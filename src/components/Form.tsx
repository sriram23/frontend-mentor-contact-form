import "./form.css"

const Form = () => {
    return <div className="form-container">
        <h2>Contact Us</h2>
        <div className="inner-container">
            <div className="name-container">
                <div>
                    <label htmlFor="first-name">First Name <sup>*</sup></label>
                    <input type="text" id="first-name" name="first-name" />
                </div>
                <div>
                    <label htmlFor="last-name">Last Name <sup>*</sup></label>
                    <input type="text" id="last-name" name="last-name" />
                </div>
            </div>
            <div>
                <label htmlFor="email">Email Address <sup>*</sup></label>
                <input type="email" id="email" name="email" />
            </div>
            <div>
                <label>Query Type <sup>*</sup></label>
                <input type="radio" id="general-enquiry" name="query-type"></input>
                <label htmlFor="general-enquiry">General Enquiry</label>
                <input type="radio" id="support-request" name="query-type"></input>
                <label htmlFor="support-request">Support Request</label>
            </div>
            <div>
                <label htmlFor="message">Message <sup>*</sup></label>
                <textarea id="message" name="message"></textarea>
            </div>
            <div>
                <input type="checkbox" name="consent" id="consent" />
                <label htmlFor="consent">I consent to being contacted by the team <sup>*</sup></label>
            </div>
            <div>
                <button>Submit</button>
            </div>
        </div>
    </div>
}

export default Form