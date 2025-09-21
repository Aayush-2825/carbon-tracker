import Select from "@mui/joy/Select";
import Option from "@mui/joy/Option";

function handleChange(array, setArray, value, index, field) {
  const updatedInstances = [...array];
  updatedInstances[index][field] = value;
  setArray(updatedInstances);
}

const FacilityYearMonth = (data) => {
  const facilities = [
    "Residential Areas",
    "Hostels",
    "Academic Area",
    "Health Centre",
    "Schools",
    "Visitor's Hostel",
    "Servant's Quarters",
    "Shops/Bank/PO",
    "Lawns and Horticulture",
    "Dhobhighat",
    "Others",
  ];

  // Generate years dynamically from 2020 → current year + 1
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 6 }, (_, i) => 2020 + i).filter(
    (y) => y <= currentYear + 1
  );

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return (
    <div className="calcForm">
      {/* Facility Select */}
      <div className="inputs">
        <h3>
          Facility<p style={{ display: "inline", color: "red" }}>*</p>
        </h3>
        <Select
          className="Select"
          value={data.lastInstance.facilityName || null}
          placeholder="Choose Facility"
          onChange={(event, value) =>
            handleChange(
              data.array,
              data.setArray,
              value,
              data.array.length - 1,
              "facilityName"
            )
          }
        >
          {facilities.map((facility) => (
            <Option key={facility} value={facility}>
              {facility}
            </Option>
          ))}
        </Select>
      </div>

      {/* Year Select */}
      <div className="inputs">
        <h3>
          Year<p style={{ display: "inline", color: "red" }}>*</p>
        </h3>
        <Select
          className="Select"
          value={data.lastInstance.year || null}
          placeholder="Choose Year"
          onChange={(event, value) =>
            handleChange(
              data.array,
              data.setArray,
              value,
              data.array.length - 1,
              "year"
            )
          }
        >
          {years.map((year) => (
            <Option key={year} value={year}>
              {year}
            </Option>
          ))}
        </Select>
      </div>

      {/* Month Select */}
      <div className="inputs">
        <h3>
          Month<p style={{ display: "inline", color: "red" }}>*</p>
        </h3>
        <Select
          className="Select"
          value={data.lastInstance.month || null}
          placeholder="Choose Month"
          onChange={(event, value) =>
            handleChange(
              data.array,
              data.setArray,
              value,
              data.array.length - 1,
              "month"
            )
          }
        >
          {months.map((month) => (
            <Option key={month} value={month}>
              {month}
            </Option>
          ))}
        </Select>
      </div>
    </div>
  );
};

export default FacilityYearMonth;
