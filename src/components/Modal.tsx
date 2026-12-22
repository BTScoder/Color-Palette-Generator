interface ModalProps {
    children: React.ReactNode;
    // onClose: () => void;
    isModalOpen: boolean;
    setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    // isOpen: boolean;

}
import { useRef, useEffect } from "react";

function Modal({ children, isModalOpen, setIsModalOpen }: ModalProps) {
    // const [isOpen, setIsOpen] = useState(false)
    const modalRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!isModalOpen) return;

        const handleClickOutside = (event: MouseEvent) => {
            if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
                setIsModalOpen(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)

        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }

    }, [isModalOpen])

    return (
        <>
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
                <div className="relative mx-4 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg bg-white p-5 shadow-lg sm:mx-0 sm:p-6"
                    ref={modalRef}
                >

                    {/* Close button */}
                    <button
                        onClick={() => setIsModalOpen(false)}
                        className="absolute right-4 top-4 text-gray-500 hover:text-gray-700 text-2xl"
                    >
                        &times;
                    </button>

                    {children}
                </div>
            </div>
        </>
    )
}

export default Modal