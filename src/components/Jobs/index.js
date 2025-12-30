import {Component} from 'react'
import Cookies from 'js-cookie'
import {BsSearch} from 'react-icons/bs'
import Loader from 'react-loader-spinner'

import Header from '../Header'
import ProfileDetails from '../ProfileDetails'
import FiltersGroup from '../FiltersGroup'
import JobCard from '../JobCard'

import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Jobs extends Component {
  state = {
    profileDetails: {},
    profileApiStatus: apiStatusConstants.initial,
    jobsList: [],
    jobsApiStatus: apiStatusConstants.initial,
    searchInput: '',
    activeSalaryRangeId: '',
    employmentTypesChecked: [],
    locationsChecked: [],
  }

  componentDidMount() {
    this.getProfileDetails()
    this.getJobs()
  }

  updateEmploymentTypesChecked = id => {
    this.setState(
      prev => ({
        employmentTypesChecked: prev.employmentTypesChecked.includes(id)
          ? prev.employmentTypesChecked.filter(each => each !== id)
          : [...prev.employmentTypesChecked, id],
      }),
      this.getJobs,
    )
  }

  updateSalaryRangeId = id =>
    this.setState({activeSalaryRangeId: id}, this.getJobs)

  updateLocationsChecked = id => {
    this.setState(
      prev => ({
        locationsChecked: prev.locationsChecked.includes(id)
          ? prev.locationsChecked.filter(each => each !== id)
          : [...prev.locationsChecked, id],
      }),
      this.getJobs,
    )
  }

  getJobs = async () => {
    this.setState({jobsApiStatus: apiStatusConstants.inProgress})

    const {
      employmentTypesChecked,
      activeSalaryRangeId,
      searchInput,
      locationsChecked,
    } = this.state

    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${employmentTypesChecked.join()}&minimum_package=${activeSalaryRangeId}&search=${searchInput}&location=${locationsChecked.join()}`

    const response = await fetch(apiUrl, {
      headers: {Authorization: `Bearer ${jwtToken}`},
    })

    const data = await response.json()

    if (response.ok) {
      const updatedJobs = data.jobs.map(each => ({
        id: each.id,
        title: each.title,
        rating: each.rating,
        companyLogoUrl: each.company_logo_url,
        employmentType: each.employment_type,
        location: each.location,
        packagePerAnnum: each.package_per_annum,
        jobDescription: each.job_description,
      }))

      this.setState({
        jobsList: updatedJobs,
        jobsApiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({jobsApiStatus: apiStatusConstants.failure})
    }
  }

  getProfileDetails = async () => {
    this.setState({profileApiStatus: apiStatusConstants.inProgress})

    const jwtToken = Cookies.get('jwt_token')
    const response = await fetch('https://apis.ccbp.in/profile', {
      headers: {Authorization: `Bearer ${jwtToken}`},
    })
    const data = await response.json()

    if (response.ok) {
      this.setState({
        profileDetails: {
          name: data.profile_details.name,
          profileImageUrl: data.profile_details.profile_image_url,
          shortBio: data.profile_details.short_bio,
        },
        profileApiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({profileApiStatus: apiStatusConstants.failure})
    }
  }

  renderJobsFailureView = () => (
    <div className="jobs-api-failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="job-api-failure-image"
      />
      <h1 className="failure-view-heading">
        Oops! Something Went Wrong
      </h1>
      <p className="failure-view-description">
        We cannot seem to find the page you are looking for
      </p>
      <button type="button" className="retry-button" onClick={this.getJobs}>
        Retry
      </button>
    </div>
  )

  renderJobsList = () => {
    const {jobsList} = this.state
    return jobsList.length > 0 ? (
      <ul className="jobs-list">
        {jobsList.map(each => (
          <JobCard key={each.id} jobDetails={each} />
        ))}
      </ul>
    ) : (
      <div className="no-jobs-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
          alt="no jobs"
          className="no-jobs-image"
        />
        <h1>No Jobs Found</h1>
        <p>We could not find any jobs. Try other filters.</p>
      </div>
    )
  }

  renderJobsBasedOnApiStatus = () => {
    const {jobsApiStatus} = this.state

    switch (jobsApiStatus) {
      case apiStatusConstants.inProgress:
        return (
          <div className="jobs-loader-container" data-testid="loader">
            <Loader type="ThreeDots" color="#ffffff" height={50} width={50} />
          </div>
        )
      case apiStatusConstants.success:
        return this.renderJobsList()
      case apiStatusConstants.failure:
        return this.renderJobsFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="jobs-page-container">
        <Header />
        <div className="jobs-page">
          <div className="side-bar">
            <ProfileDetails />
            <FiltersGroup
              updateEmploymentTypesChecked={this.updateEmploymentTypesChecked}
              updateSalaryRangeId={this.updateSalaryRangeId}
              updateLocationsChecked={this.updateLocationsChecked}
              activeSalaryRangeId={this.state.activeSalaryRangeId}
            />
          </div>

          <div className="jobs-container">
            <div className="search-bar">
              <input
                type="search"
                placeholder="Search"
                className="search-input"
                onChange={e =>
                  this.setState({searchInput: e.target.value})
                }
              />
              <button
                type="button"
                data-testid="searchButton"
                onClick={this.getJobs}
              >
                <BsSearch />
              </button>
            </div>

            {this.renderJobsBasedOnApiStatus()}
          </div>
        </div>
      </div>
    )
  }
}

export default Jobs
