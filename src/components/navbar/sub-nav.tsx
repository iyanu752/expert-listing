import { useState, useRef, useEffect } from 'react';
import Home from '@/assets/Home 1.svg'
import ToolBox from '@/assets/Toolbox.svg'
import Profile from '@/assets/Profile 1.svg'
import Page from '@/assets/Article.svg'
import Task from '@/assets/task-square.svg'
import Scroll from '@/assets/Scroll.svg'
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function SubNav() {
    const [activeTab, setActiveTab] = useState('Dashboard');
    const scrollContainerRef = useRef<HTMLUListElement | null>(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(false);
    type ScrollDirection = "left" | "right";
    const navItems = [
        { icon: Home, label: 'Dashboard', id: 'Dashboard' },
        { icon: ToolBox, label: 'Listings', id: 'Listings' },
        { icon: Profile, label: 'Users', id: 'Users' },
        { icon: Page, label: 'Request', id: 'Request' },
        { icon: Scroll, label: 'Applications', id: 'Applications' },
        { icon: Task, label: 'Tasks', id: 'Tasks' },
    ];

    const checkScroll = () => {
        if (scrollContainerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
            setShowLeftArrow(scrollLeft > 0);
            setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
        }
    };

    useEffect(() => {
        checkScroll();
        window.addEventListener('resize', checkScroll);
        return () => window.removeEventListener('resize', checkScroll);
    }, []);



        const scroll = (direction: ScrollDirection) => {
        if (!scrollContainerRef.current) return;

        const scrollAmount = 200;

        scrollContainerRef.current.scrollBy({
            left: direction === "left" ? -scrollAmount : scrollAmount,
            behavior: "smooth",
        });
        };

    return (
      <nav className="bg-white border-b border-b-[#F4F4F5] h-16.75 w-full flex items-center justify-center relative sticky top-20.5 z-40">
            <ul className='hidden lg:flex px-19.5 py-3.5 items-center justify-center gap-[52.8px]'>
                {navItems.map((item) => (
                    <li 
                        key={item.id}
                        className={`
                            py-1.75 px-[32.5px] rounded-xl transition-all duration-200
                            ${activeTab === item.id 
                                ? 'bg-[#176D58]/15' 
                                : 'hover:bg-[#176D58]/15'
                            }
                        `}
                    >
                        <button 
                            className='cursor-pointer gap-2 flex items-center'
                            onClick={() => setActiveTab(item.id)}
                        >
                            <img src={item.icon} alt={item.label.toLowerCase()} />
                            <span className={`
                                text-[14px] transition-all duration-200
                                ${activeTab === item.id 
                                    ? 'font-bold text-[#176D58]' 
                                    : 'font-medium text-[#3D3D3D]'
                                }
                            `}>
                                {item.label}
                            </span>
                        </button>
                    </li>
                ))}
            </ul>

            <div className='lg:hidden w-full relative flex items-center'>
                {showLeftArrow && (
                    <button
                        onClick={() => scroll('left')}
                        className='absolute left-0 z-10 bg-linear-to-r from-white via-white to-transparent pl-2 pr-6 h-full flex items-center'
                        aria-label="Scroll left"
                    >
                        <div className='bg-[#176D58] text-white rounded-full p-1 shadow-md hover:bg-[#105B48] transition-colors'>
                            <ChevronLeft size={20} />
                        </div>
                    </button>
                )}

                <ul 
                    ref={scrollContainerRef}
                    onScroll={checkScroll}
                    className='flex items-center gap-3 overflow-x-auto scrollbar-hide px-4 py-3.5 w-full scroll-smooth'
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {navItems.map((item, index) => (
                        <li 
                            key={item.id}
                            className={`
                                shrink-0 py-2 px-4 rounded-xl transition-all duration-200
                                ${activeTab === item.id 
                                    ? 'bg-[#176D58]/15 scale-100' 
                                    : 'hover:bg-[#176D58]/15 active:scale-95'
                                }
                            `}
                            style={{
                                animation: `slideIn 0.3s ease-out ${index * 50}ms both`
                            }}
                        >
                            <button 
                                className='cursor-pointer gap-2 flex items-center whitespace-nowrap'
                                onClick={() => setActiveTab(item.id)}
                            >
                                <img src={item.icon} alt={item.label.toLowerCase()} className='w-5 h-5' />
                                <span className={`
                                    text-[13px] transition-all duration-200
                                    ${activeTab === item.id 
                                        ? 'font-bold text-[#176D58]' 
                                        : 'font-medium text-[#3D3D3D]'
                                    }
                                `}>
                                    {item.label}
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>

                {/* Right Arrow */}
                {showRightArrow && (
                    <button
                        onClick={() => scroll('right')}
                        className='absolute right-0 z-10 bg-linear-to-l from-white via-white to-transparent pr-2 pl-6 h-full flex items-center'
                        aria-label="Scroll right"
                    >
                        <div className='bg-[#176D58] text-white rounded-full p-1 shadow-md hover:bg-[#105B48] transition-colors'>
                            <ChevronRight size={20} />
                        </div>
                    </button>
                )}
            </div>

            <style>{`
                @keyframes slideIn {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </nav>
    );
}