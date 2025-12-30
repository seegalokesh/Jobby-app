import './index.css'

const employmentTypesList = [
  {label: 'Full Time', employmentTypeId: 'FULLTIME'},
  {label: 'Part Time', employmentTypeId: 'PARTTIME'},
  {label: 'Freelance', employmentTypeId: 'FREELANCE'},
  {label: 'Internship', employmentTypeId: 'INTERNSHIP'},
]

const salaryRangesList = [
  {salaryRangeId: '1000000', label: '10 LPA and above'},
  {salaryRangeId: '2000000', label: '20 LPA and above'},
  {salaryRangeId: '3000000', label: '30 LPA and above'},
  {salaryRangeId: '4000000', label: '40 LPA and above'},
]

const locationsList = [
  {label: 'Hyderabad', locationId: 'HYDERABAD'},
  {label: 'Bangalore', locationId: 'BANGALORE'},
  {label: 'Chennai', locationId: 'CHENNAI'},
  {label: 'Delhi', locationId: 'DELHI'},
  {label: 'Mumbai', locationId: 'MUMBAI'},
]

const FiltersGroup = props => {
  const {
    updateEmploymentTypesChecked,
    updateSalaryRangeId,
    updateLocationsChecked,
    activeSalaryRangeId,
  } = props

  return (
    <div className="filters-group-container">
      {/* Employment Type */}
      <h1 className="filter-heading">Type of Employment</h1>
      <ul className="filters-list">
        {employmentTypesList.map(each => (
          <li className="filters-list-item" key={each.employmentTypeId}>
            <input
              type="checkbox"
              id={each.employmentTypeId}
              className="checkbox-input"
              onChange={() =>
                updateEmploymentTypesChecked(each.employmentTypeId)
              }
            />
            <label
              htmlFor={each.employmentTypeId}
              className="filter-label"
            >
              {each.label}
            </label>
          </li>
        ))}
      </ul>

      <hr className="separator" />

      {/* Salary Range */}
      <h1 className="filter-heading">Salary Range</h1>
      <ul className="filters-list">
        {salaryRangesList.map(each => (
          <li className="filters-list-item" key={each.salaryRangeId}>
            <input
              type="radio"
              id={each.salaryRangeId}
              name="salary"
              className="checkbox-input"
              checked={each.salaryRangeId === activeSalaryRangeId}
              onChange={() => updateSalaryRangeId(each.salaryRangeId)}
            />
            <label
              htmlFor={each.salaryRangeId}
              className="filter-label"
            >
              {each.label}
            </label>
          </li>
        ))}
      </ul>

      <hr className="separator" />

      {/* Location */}
      <h1 className="filter-heading">Location</h1>
      <ul className="filters-list">
        {locationsList.map(each => (
          <li className="filters-list-item" key={each.locationId}>
            <input
              type="checkbox"
              id={each.locationId}
              className="checkbox-input"
              onChange={() => updateLocationsChecked(each.locationId)}
            />
            <label
              htmlFor={each.locationId}
              className="filter-label"
            >
              {each.label}
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default FiltersGroup
