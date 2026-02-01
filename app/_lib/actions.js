"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth, signIn, signOut } from "./auth";
import supabase from "./supabase";

export async function signInAction() {
  await signIn("google", { redirectTo: "/account" });
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}

export async function updateGuestAction(formData) {
  const session = await auth();
  if (!session) throw new Error("You must be logged in");

  const nationalId = formData.get("nationalID");
  const [nationality, countryFlag] = formData.get("nationality").split("%");

  if (!/^[a-zA-Z0-9]{6,12}$/.test(nationalId))
    throw new Error("Please provide a valid national ID");

  const { error } = await supabase
    .from("guests")
    .update({
      nationality,
      nationalId,
      countryFlag,
    })
    .eq("id", session.user.guestId);

  if (error) throw new Error("Guest profile could not be updated");

  revalidatePath("/account/profile");
}

export async function deleteBookingAction(bookingId) {
  const session = await auth();
  if (!session) throw new Error("You must be logged in");

  const { data } = await supabase
    .from("bookings")
    .select("guestId")
    .eq("id", bookingId)
    .single();

  if (data?.guestId !== session.user.guestId)
    throw new Error("You are not allowed to delete this reservation");

  const { error } = await supabase
    .from("bookings")
    .delete()
    .eq("id", bookingId)
    .eq("guestId", session.user.guestId);

  if (error) throw new Error("Reservation could not be deleted");

  revalidatePath("/account/reservations");
}

export async function updateBookingAction(formData) {
  const session = await auth();
  if (!session) throw new Error("You must be logged in");

  const bookingId = Number(formData.get("bookingId"));

  const { data } = await supabase
    .from("bookings")
    .select("guestId")
    .eq("id", bookingId)
    .single();

  if (data?.guestId !== session.user.guestId)
    throw new Error("You are not allowed to update this reservation");

  const { error } = await supabase
    .from("bookings")
    .update({
      numGuests: Number(formData.get("numGuests")),
      observations: formData.get("observations").slice(0, 1000),
    })
    .eq("id", bookingId)
    .eq("guestId", session.user.guestId);

  if (error) throw new Error("Reservation could not be updated");

  revalidatePath(`/account/reservations/edit/${bookingId}`);
  revalidatePath("/account/reservations");
  redirect("/account/reservations");
}

export async function createBookingAction(bookingData, formData) {
  const session = await auth();
  if (!session) throw new Error("You must be logged in");

  const newBooking = {
    ...bookingData,
    guestId: session.user.guestId,
    numGuests: Number(formData.get("numGuests")),
    extrasPrice: 0,
    totalPrice: bookingData.cabinPrice,
    status: "unconfirmed",
    hasBreakfast: false,
    isPaid: false,
    observations: formData.get("observations").slice(0, 1000),
  };

  const { error } = await supabase.from("bookings").insert([newBooking]);
  if (error) throw new Error("Reservation could not be created");

  revalidatePath(`/cabins/${bookingData.cabinId}`);
  revalidatePath("/account/reservations");
  redirect("/cabins/thank-you");
}
