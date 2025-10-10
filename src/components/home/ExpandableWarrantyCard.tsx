import { useState } from "react";

type WarrantyCard = any

// export function ExpandableWarrantyCard({ card, index }: { card: WarrantyCard; index: number }) {

//     const [isHovered, setIsHovered] = useState(false);

//     const colorVariants = {
//         blue: 'bg-blue-500',
//         green: 'bg-green-500',
//         purple: 'bg-purple-500',
//         emerald: 'bg-emerald-500',
//         orange: 'bg-orange-500',
//         teal: 'bg-teal-500'
//     };
//     return (
//         <div
//             className="group bg-white rounded-2xl p-8 border border-gray-200 shadow-[0_4px_0_0_rgba(0,0,0,0.1)] hover:shadow-2xl transition-all duration-500 cursor-pointer relative overflow-hidden transform hover:-translate-y-2"
//             onMouseEnter={() => setIsHovered(true)}
//             onMouseLeave={() => setIsHovered(false)}
//             style={{
//                 animationDelay: `${index * 100}ms`
//             }}
//         >
//             {/* Animated Background Gradient */}
//             <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

//             {/* Animated Border */}
//             <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-[#8dc84b]/20 transition-all duration-500"></div>

//             {/* Badge */}
//             <div className="inline-flex items-center px-3 py-1 bg-[#8dc84b]/10 text-[#8dc84b] text-xs font-semibold rounded-full mb-6 relative z-10 group-hover:bg-[#8dc84b] group-hover:text-white transition-all duration-300">
//                 {card.badge}
//             </div>

//             {/* Header */}
//             <div className="flex items-start gap-4 mb-6 relative z-10">
//                 <div className="w-14 h-14 bg-gradient-to-br from-gray-100 to-gray-50 rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:shadow-lg transition-all duration-500 flex-shrink-0">
//                     <img
//                         src={card.icon}
//                         alt={card.title}
//                         className="w-7 h-7 opacity-80 group-hover:opacity-100 transition-opacity duration-300"
//                     />
//                 </div>
//                 <div>
//                     <h4 className="text-xl font-bold text-gray-900 group-hover:text-gray-800 transition-colors duration-300 mb-2">
//                         {card.title}
//                     </h4>
//                     <p className="text-gray-600 text-sm leading-relaxed">
//                         {card.description}
//                     </p>
//                 </div>
//             </div>

//             {/* Features List */}
//             <ul className="space-y-3 relative z-10">
//                 {card.items.map((item, itemIndex) => (
//                     <li
//                         key={itemIndex}
//                         className="flex items-start text-gray-700 group-hover:text-gray-800 transition-colors duration-300"
//                     >
//                         <div className="w-2 h-2 bg-[#8dc84b] rounded-full mr-3 mt-2 flex-shrink-0 group-hover:scale-125 transition-transform duration-300"></div>
//                         <span className="text-sm leading-relaxed flex-1">{item}</span>
//                     </li>
//                 ))}
//             </ul>

//             {/* Hover Action Indicator */}
//             <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
//                 <div className="w-8 h-8 bg-[#8dc84b] rounded-full flex items-center justify-center text-white text-sm">
//                     ↓
//                 </div>
//             </div>
//         </div>
//     );
// }

// Enhanced Card Component
export function EnhancedWarrantyCard({ card, index }: { card: WarrantyCard; index: number }) {
    const [isHovered, setIsHovered] = useState(false);

    const colorVariants = {
        blue: 'bg-blue-500',
        green: 'bg-green-500',
        purple: 'bg-purple-500',
        emerald: 'bg-emerald-500',
        orange: 'bg-orange-500',
        teal: 'bg-teal-500'
    };

    return (
        <div 
            className="group bg-white rounded-2xl p-8 border border-gray-200 shadow-[0_4px_0_0_rgba(0,0,0,0.1)] hover:shadow-2xl transition-all duration-500 cursor-pointer relative overflow-hidden transform hover:-translate-y-2"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                animationDelay: `${index * 100}ms`
            }}
        >
            {/* Animated Background Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
            
            {/* Animated Border */}
            <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-[#8dc84b]/20 transition-all duration-500"></div>

            {/* Badge */}
            <div className="inline-flex items-center px-3 py-1 bg-[#8dc84b]/10 text-[#8dc84b] text-xs font-semibold rounded-full mb-6 relative z-10 group-hover:bg-[#8dc84b] group-hover:text-white transition-all duration-300">
                {card.badge}
            </div>

            {/* Header */}
            <div className="flex items-start gap-4 mb-6 relative z-10">
                <div className="w-14 h-14 bg-gradient-to-br from-gray-100 to-gray-50 rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:shadow-lg transition-all duration-500 flex-shrink-0">
                    <img 
                        src={card.icon} 
                        alt={card.title}
                        className="w-7 h-7 opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                    />
                </div>
                <div>
                    <h4 className="text-xl font-bold text-gray-900 group-hover:text-gray-800 transition-colors duration-300 mb-2">
                        {card.title}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                        {card.description}
                    </p>
                </div>
            </div>

            {/* Features List */}
            <ul className="space-y-3 relative z-10">
                {card.items.map((item: any , itemIndex: any) => (
                    <li 
                        key={itemIndex}
                        className="flex items-start text-gray-700 group-hover:text-gray-800 transition-colors duration-300"
                    >
                        <div className="w-2 h-2 bg-[#8dc84b] rounded-full mr-3 mt-2 flex-shrink-0 group-hover:scale-125 transition-transform duration-300"></div>
                        <span className="text-sm leading-relaxed flex-1">{item}</span>
                    </li>
                ))}
            </ul>

            {/* Hover Action Indicator */}
            <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                <div className="w-8 h-8 bg-[#8dc84b] rounded-full flex items-center justify-center text-white text-sm">
                    ↓
                </div>
            </div>
        </div>
    );
}