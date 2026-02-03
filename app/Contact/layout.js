import Link from "next/link";

const ContactLayout = ({ children }) => {
    return (
        <div>

            <h1>Contact Layout</h1>
                <nav>
                    <ul>
                        <Link href="/Contact"><li> Contact </li></Link>
                        <Link href="/Contact/ContactDetails"><li> Contact Details </li></Link>
                    </ul>
                </nav>
            {children}
        </div>
    )
}

export default ContactLayout