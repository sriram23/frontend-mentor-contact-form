import "./form.css"

const Form = () => {
    return <div className="form-container">
        <h2>Contact Us</h2>
        <div>
            <div className="name-container">
                <div className="input-container first-name">
                    <label htmlFor="first-name">First Name <sup>*</sup></label>
                    <input type="text" id="first-name" name="first-name" />
                    <span className="error-message">A sample error message</span>
                </div>
                <div className="input-container last-name">
                    <label htmlFor="last-name">Last Name <sup>*</sup></label>
                    <input type="text" id="last-name" name="last-name" />
                    <span className="error-message">A sample error message</span>
                </div>
            </div>
            <div className="input-container">
                <label htmlFor="email">Email Address <sup>*</sup></label>
                <input type="email" id="email" name="email" />
                <span className="error-message">A sample error message</span>
            </div>
            <div>
                <label>Query Type <sup>*</sup></label>
                <div className="radio-container">
                    <div className="radio-element">
                        <input type="radio" id="general-enquiry" name="query-type"></input>
                        <label htmlFor="general-enquiry">General Enquiry</label>
                    </div>
                    <div className="radio-element">
                        <input type="radio" id="support-request" name="query-type"></input>
                        <label htmlFor="support-request">Support Request</label>
                    </div>
                </div>
                <span className="error-message">A sample error message</span>
            </div>
            <div className="input-container">
                <label htmlFor="message">Message <sup>*</sup></label>
                <textarea rows={4} id="message" name="message"></textarea>
                <span className="error-message">A sample error message</span>
            </div>
            <div className="checkbox-container">
                <input type="checkbox" name="consent" id="consent" />
                <label htmlFor="consent">I consent to being contacted by the team <sup>*</sup></label>
            </div>
            <span className="error-message">A sample error message</span>
            <div className="submit-button-container">
                <button>Submit</button>
            </div>
        </div>
    </div>
}

export default Form