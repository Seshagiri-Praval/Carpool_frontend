import { useState } from "react"
import { type IModalsProps } from "../Types/CarPool"
import { useNavigate } from "react-router-dom";
export default function Modals({ children }: IModalsProps) {
    const [show, setShow] = useState<boolean>(true);
    const navigate=useNavigate();
    function CloseModal(event: React.MouseEvent<HTMLButtonElement>) {
        setShow(false);
        navigate("/")
    }
    return (
        <div className="modal-container">
            {show &&
            // <div className="modal-backdrop fade show"></div>
            <div className="modal show d-block">
                <div className="modal-dialog modal-dialog-centered modal-md modal-lg  modal-xxl">
                    <div className="modal-content ">
                        <div className="modal-header border-0 py-2">
                            <h2 className='modal-title fs-4'>Signup Form</h2>
                            <button type="button" className="btn-close" onClick={(event) => CloseModal(event)}></button>
                        </div>
                        <div className="modal-body ">
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        }   
        </div>
    )
}