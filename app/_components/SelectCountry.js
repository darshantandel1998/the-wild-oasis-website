import { getCountries } from "@/app/_lib/data-service";

async function SelectCountry({ id, name, defaultCountry, className }) {
  const countries = await getCountries();

  const defaultFlag =
    countries.find((country) => country.name === defaultCountry)?.flag ?? "";

  return (
    <select
      id={id}
      name={name}
      defaultValue={`${defaultCountry}%${defaultFlag}`}
      className={className}
    >
      <option value="">Select country...</option>
      {countries.map((country) => (
        <option key={country.name} value={`${country.name}%${country.flag}`}>
          {country.name}
        </option>
      ))}
    </select>
  );
}

export default SelectCountry;
