export default function Footer ( ) {
    const currentYear  = new Date().getFullYear()
    return (
        <div className="footer">
            <p><strong>X lite</strong> © {currentYear} </p>
        </div>
    )
}