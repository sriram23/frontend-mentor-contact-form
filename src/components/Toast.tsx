import "./toast.css"

import CHECK from "../assets/images/icon-success-check.svg"
const Toast = (props: {title: string, message: string}) => {
    const {title, message} = props
    return <div className="toast-main-container">
        <div className="toast-title-container">
            <img src={CHECK} alt="Success" />
            <h2>{title}</h2>
        </div>
        <p className="toast-message">{message}</p>
    </div>
}

export default Toast