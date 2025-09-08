export default function Card() {
    return (
        <div className="bg-white p-6 rounded-lg shadow-lg text-black flex flex-col max-w-md text-left">
            <h2 className="text-3xl font-bold self-center mb-3">Hello World</h2>
            <p className="text-left">The European languages are members of the same family. Their separate existence is a myth. For science, music, sport, etc, Europe uses the same vocabulary. The languages only differ in their grammar, their pronunciation and their most common words. Everyone realizes why a new common language would be desirable: one could refuse to pay expensive translators. To achieve this, it would be necessary to have uniform grammar, pronunciation and more common words. </p>
            <a href="#" className="mt-4 text-blue-500 hover:underline">Read more<span style={{clipPath: "inset(50%)", whiteSpace: "nowrap", borderWidth: "0", width:"1px", height:"1px", margin:"1px", padding:"0", position:"absolute"}}> about european languages.</span></a>
        </div>
    )
}