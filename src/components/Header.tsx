
interface HeaderProps {
    phone: string,
    address: string
}

function Header(props: HeaderProps) {

    return (
        <header>
            <nav>
                <div className="flex items-center justify-between p-6 lg:px-8">
                    <img src="/logo.svg" alt="Logo" />
                    <div className="text-lg font-bold text-white">{props.phone}</div>
                    <div className="text-sm text-white">{props.address}</div>
                    <button>Наши залы</button>
                    <button>Забронировать</button>
                </div>
            </nav>
        </header>
    )

}
export default Header;