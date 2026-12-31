import { useState } from "react";
import "./form.css"

interface ContactForm {
    firstName: string;
    lastName: string;
    email: string;
    queryType: "general-enquiry" | "support-request" | "";
    message: string;
    consent: boolean;
}

const initialFormValue:ContactForm = {
    firstName: "",
    lastName: "",
    email: "",
    queryType: "",
    message: "",
    consent: false
}
const Form = () => {
    const [formData, setFormData] = useState(initialFormValue)

    const formValueChange = (key: keyof ContactForm, value: string|boolean) => {
        setFormData(prev => ({
            ...prev,
            [key]: value
        }))
    }

    return <div className="form-container">
        <h2>Contact Us</h2>
        <div>
            <div className="name-container">
                <div className="input-container first-name">
                    <label htmlFor="first-name">First Name <sup>*</sup></label>
                    <input type="text" onChange={(e) => formValueChange('firstName', e.target.value)} id="first-name" name="first-name" value={formData.firstName} />
                    <span className="error-message">A sample error message</span>
                </div>
                <div className="input-container last-name">
                    <label htmlFor="last-name">Last Name <sup>*</sup></label>
                    <input type="text" onChange={(e) => formValueChange('lastName', e.target.value)} id="last-name" name="last-name" value={formData.lastName}/>
                    <span className="error-message">A sample error message</span>
                </div>
            </div>
            <div className="input-container">
                <label htmlFor="email">Email Address <sup>*</sup></label>
                <input type="email" onChange={(e) => formValueChange('email', e.target.value)} id="email" name="email" value={formData.email} />
                <span className="error-message">A sample error message</span>
            </div>
            <div>
                <label>Query Type <sup>*</sup></label>
                <div className="radio-container">
                    <div className={`radio-element ${formData.queryType === 'general-enquiry' && 'active-radio'}`} onClick={() => formValueChange('queryType','general-enquiry')}>
                        <input type="radio" checked={formData.queryType === 'general-enquiry'} id="general-enquiry" name="query-type"></input>
                        <label htmlFor="general-enquiry">General Enquiry</label>
                    </div>
                    <div className={`radio-element ${formData.queryType === 'support-request' && 'active-radio'}`} onClick={() => formValueChange('queryType','support-request')}>
                        <input type="radio" checked={formData.queryType === 'support-request'} id="support-request" name="query-type"></input>
                        <label htmlFor="support-request">Support Request</label>
                    </div>
                </div>
                <span className="error-message">A sample error message</span>
            </div>
            <div className="input-container">
                <label htmlFor="message">Message <sup>*</sup></label>
                <textarea rows={4} id="message" onChange={(e) => formValueChange('message', e.target.value)} name="message" value={formData.message}></textarea>
                <span className="error-message">A sample error message</span>
            </div>
            <div className="checkbox-container">
                <input type="checkbox" onChange={() => formValueChange('consent', !formData.consent)} name="consent" id="consent" />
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