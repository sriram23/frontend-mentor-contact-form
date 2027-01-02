import { useState } from "react";
import "./form.css"
import { contactFormSchema } from "../schema/contact-form.schema";
import Toast from "./Toast";

interface ContactForm {
    firstName: string;
    lastName: string;
    email: string;
    queryType: "general-enquiry" | "support-request" | "";
    message: string;
    consent: boolean;
}

type FormErrors = Partial<Record<keyof ContactForm, string>>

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
    const [errors, setErrors] = useState<FormErrors>({})
    const [showToast, setShowToast] = useState(false)

    const formValueChange = (key: keyof ContactForm, value: string|boolean) => {
        setFormData(prev => ({
            ...prev,
            [key]: value
        }))
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const result = contactFormSchema.safeParse(formData)

        if(!result.success){

            const fieldErrors: FormErrors = {}
            result.error.issues.forEach((issue) => {
                const field = issue.path[0] as keyof ContactForm

                if(field) {
                    fieldErrors[field] = issue.message
                }
            })
            setErrors(fieldErrors)
            return
        }
        setErrors({})
        setFormData(initialFormValue)
        setShowToast(true)
        setTimeout(()=> setShowToast(false), 5000)
        console.log("Form submitted successfully! ", result.data)
    }

    return <form className="form-container" onSubmit={handleSubmit}>
        <h2>Contact Us</h2>
        <div>
            <div className="name-container">
                <div className="input-container first-name">
                    <label htmlFor="first-name">First Name <sup>*</sup></label>
                    <input className={errors.firstName?'error-fields':''} type="text" onChange={(e) => formValueChange('firstName', e.target.value)} id="first-name" name="first-name" value={formData.firstName} />
                    {errors.firstName && <span className="error-message">{errors.firstName}</span>}
                </div>
                <div className="input-container last-name">
                    <label htmlFor="last-name">Last Name <sup>*</sup></label>
                    <input className={errors.lastName?'error-fields':''} type="text" onChange={(e) => formValueChange('lastName', e.target.value)} id="last-name" name="last-name" value={formData.lastName}/>
                    {errors.lastName && <span className="error-message">{errors.lastName}</span>}
                </div>
            </div>
            <div className="input-container">
                <label htmlFor="email">Email Address <sup>*</sup></label>
                <input className={errors.email?'error-fields':''} type="text" onChange={(e) => formValueChange('email', e.target.value)} id="email" name="email" value={formData.email} />
                {errors.email && <span className="error-message">{errors.email}</span>}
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
                {errors.queryType && <span className="error-message">{errors.queryType}</span>}
            </div>
            <div className="input-container">
                <label htmlFor="message">Message <sup>*</sup></label>
                <textarea className={errors.message?'error-fields':''} rows={4} id="message" onChange={(e) => formValueChange('message', e.target.value)} name="message" value={formData.message}></textarea>
                {errors.message && <span className="error-message">{errors.message}</span>}
            </div>
            <div className="checkbox-container">
                <input checked={formData.consent} type="checkbox" onChange={() => formValueChange('consent', !formData.consent)} name="consent" id="consent" />
                <label htmlFor="consent">I consent to being contacted by the team <sup>*</sup></label>
            </div>
            {errors.consent && <span className="error-message">{errors.consent}</span>}
            <div className="submit-button-container">
                <button type="submit">Submit</button>
            </div>
        </div>
        {showToast && <div className="toast-container"><Toast title="Message Sent!" message="Thanks for completing the form. We'll be in touch soon!" /></div>}
    </form>
}

export default Form