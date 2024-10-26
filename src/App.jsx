import { useEffect, useState } from "react";
import "./App.css";
import BreweryChart from "./components/BreweryChart";

function App() {
  const types = [
    "micro",
    "nano",
    "regional",
    "brewpub",
    "large",
    "planning",
    "bar",
    "contract",
    "proprietor",
    "closed",
  ];
  const [breweries, setBreweries] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");

  const [totalNumber, setTotalNumber] = useState(0);
  const [totalType, setTotalType] = useState({
    micro: 0,
    nano: 0,
    regional: 0,
    brewpub: 0,
    large: 0,
    planning: 0,
    bar: 0,
    contract: 0,
    proprietor: 0,
    closed: 0,
  });
  const [totalCountry, setTotalCountry] = useState(0);
  const [totalState, setTotalState] = useState(0);
  const [totalCity, setTotalCity] = useState(0);
  const [stateData, setStateData] = useState([]);

  const updateDashboard = () => {
    const total = breweries.length;
    setTotalNumber(total);
    const typeObj = {
      micro: 0,
      nano: 0,
      regional: 0,
      brewpub: 0,
      large: 0,
      planning: 0,
      bar: 0,
      contract: 0,
      proprietor: 0,
      closed: 0,
    };
    const countryObj = {};
    const stateObj = {};
    const cityObj = {};
    breweries.forEach((brewery) => {
      typeObj[brewery.brewery_type] += 1;
      if (countryObj[brewery.country]) {
        countryObj[brewery.country] += 1;
      } else {
        countryObj[brewery.country] = 1;
      }
      if (stateObj[brewery.state]) {
        stateObj[brewery.state] += 1;
      } else {
        stateObj[brewery.state] = 1;
      }
      if (cityObj[brewery.city]) {
        cityObj[brewery.city] += 1;
      } else {
        cityObj[brewery.city] = 1;
      }
    });

    const stateDataArray = Object.entries(stateObj).map(([state, count]) => ({
      state: state,
      value: count,
    }));
    setStateData(stateDataArray);

    setTotalType(typeObj);
    setTotalCountry(Object.keys(countryObj).length);
    setTotalState(Object.keys(stateObj).length);
    setTotalCity(Object.keys(cityObj).length);
  };

  const handleChange = (e) => {
    setSearch(e.target.value);
  };
  const querySearch = async () => {
    if (search === "") {
      return;
    }
    const response = await fetch(
      `https://api.openbrewerydb.org/v1/breweries/search?query={${search}}`
    );
    const data = await response.json();
    setBreweries(data);
  };

  const filterSearch = async () => {
    if (type === "") {
      const response = await fetch(
        `https://api.openbrewerydb.org/v1/breweries?&by_state=${state}&by_city=${city}`
      );
      const data = await response.json();
      setBreweries(data);
    } else {
      const response = await fetch(
        `https://api.openbrewerydb.org/v1/breweries?by_type=${type}&by_state=${state}&by_city=${city}`
      );
      const data = await response.json();
      setBreweries(data);
    }
  };

  useEffect(() => {
    const getBreweries = async () => {
      const response = await fetch(
        "https://api.openbrewerydb.org/v1/breweries/random?size=50"
      );

      const data = await response.json();
      setBreweries(data);
    };
    getBreweries().catch(console.error);
  }, []);

  useEffect(() => {
    updateDashboard();
  }, [breweries]);
  return (
    <div className="m-20 flex flex-col gap-2">
      <div>
        <h1 className="text-3xl font-bold">Breweries</h1>

        <div className="flex flex-row gap-2">
          <div className="p-2 bg-gray-500 rounded-md">
            <h2 className="text-xl font-bold">
              Total Breweries: {totalNumber}
            </h2>
          </div>

          <div className="p-2 bg-gray-500 rounded-md">
            <h2 className="text-xl font-bold">Countries: {totalCountry}</h2>
          </div>
          <div className="p-2 bg-gray-500 rounded-md">
            <h2 className="text-xl font-bold">States: {totalState}</h2>
          </div>
          <div className="p-2 bg-gray-500 rounded-md">
            <h2 className="text-xl font-bold">Cities: {totalCity}</h2>
          </div>
        </div>
        <div className="pt-2">
          <BreweryChart data={stateData} />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex flex-row gap-2">
          <input
            placeholder="Search"
            type="text"
            name=""
            className="p-2 rounded-md"
            onChange={handleChange}
          />

          <button className="p-2" onClick={querySearch}>
            Search
          </button>
        </div>
        <div className="flex flex-row gap-2">
          <select
            name="Types"
            className="rounded-md p-2"
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">Select Type</option>
            {types.map((type) => (
              <option value={type} key={type}>
                {type}
              </option>
            ))}
          </select>

          <input
            placeholder="City"
            type="text"
            name=""
            className="p-2 rounded-md"
            onChange={(e) => setCity(e.target.value.toLowerCase())}
          />
          <input
            placeholder="State"
            type="text"
            name=""
            className="p-2 rounded-md"
            onChange={(e) => setState(e.target.value.toLowerCase())}
          />
          <button className="p-2" onClick={filterSearch}>
            Filter
          </button>
        </div>
      </div>
      <div className="">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead className="text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-4 py-3">
                Name
              </th>
              <th scope="col" className="px-4 py-3">
                Brewery Type
              </th>
              <th scope="col" className="px-4 py-3">
                City
              </th>
              <th scope="col" className="px-4 py-3">
                State
              </th>
              <th scope="col" className="px-4 py-3">
                Country
              </th>
              <th scope="col" className="px-4 py-3">
                Street
              </th>
            </tr>
          </thead>
          <tbody>
            {breweries &&
              breweries.map((brewery) => (
                <tr
                  key={brewery.id}
                  className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 cursor-pointer hover:bg-gray-600"
                  onClick={() =>
                    window.open(`/brewery/${brewery.id}`, "_blank")
                  }
                >
                  <th
                    scope="row"
                    className="px-4 py-4 font-medium text-gray-900 whitespace-break-spaces dark:text-white"
                  >
                    {brewery.name}
                  </th>
                  <td className="px-4 py-4 uppercase">
                    {brewery.brewery_type}
                  </td>
                  <td className="px-4 py-4">{brewery.city}</td>
                  <td className="px-4 py-4">{brewery.state}</td>
                  <td className="px-4 py-4">{brewery.country}</td>
                  <td className="px-4 py-4">{brewery.street}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default App;
