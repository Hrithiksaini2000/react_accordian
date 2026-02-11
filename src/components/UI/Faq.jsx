export const Faq = ({curData, toggle, isActive }) => {

    const {question, answer} = curData

    return (
        <li>
            <div className="accordion-grid">
                <p>{question}</p>
                <button onClick={toggle} className={isActive ? "active-btn" : ""}>{isActive ? "Close" : "Show"}</button>
            </div>
            <p>{isActive && answer}</p>
        </li>
    )
}