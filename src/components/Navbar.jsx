import useScroll from "../hooks/useScroll"

export default function Navbar(){
    const [scrolled, scrollY] = useScroll();
    return(
        <nav ref={scrolled} className={`fixed top-0 w-full transition-all duration-300 ${
                scrollY > 0 
                ? 'h-30 bg-black border-b border-gray-600' 
                : 'h-20 bg-amber-100 border-b border-black'
            }`}></nav>
    )
}