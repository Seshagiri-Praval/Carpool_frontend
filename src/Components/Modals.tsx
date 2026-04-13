import { useState } from "react"
import { type IModalsProps } from "../types/CarPool"
import { useNavigate } from "react-router-dom";
export default function Modals({ children }: IModalsProps) {
    const [show, setShow] = useState<boolean>(true);
    const navigate = useNavigate();
    function CloseModal() {
        setShow(false);
        navigate(-1)
    }
    return (
        <div className="modal-container">
            {show &&
                <>
                    <div className="modal-backdrop fade show"> </div>
                    <div className="modal show d-block">
                        <div className="modal-dialog modal-dialog-centered modal-lg">
                            <div className="modal-content  z-3">
                                <div className="modal-header border-0 py-2">
                                    <button type="button" className="btn-close" onClick={() => CloseModal()}></button>
                                </div>
                                <div className="modal-body">
                                    {children}
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            }
        </div>
    )
}