const Navbar = (props) => {
    return (
        <div className="flex items-center justify-between bg-white p-4 shadow-sm w-full px-6">
            <div>
                <h1 className="text-xl font-bold text-gray-800">
                    {props.title}
                </h1>
                <p className="text-sm text-gray-500">
                    {props.subtitle}
                </p>
            </div>
        </div>
    )
}

export default Navbar