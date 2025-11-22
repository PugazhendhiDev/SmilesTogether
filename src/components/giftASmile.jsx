import { Heart, Sparkles } from "lucide-react";

function GiftASmile() {
    const giftOptions = [
        { amount: 50, smiles: 1, description: "Feed a child for a day" },
        { amount: 250, smiles: 5, description: "Provide school supplies" },
        { amount: 500, smiles: 10, description: "Support a family for a week" },
        { amount: 1000, smiles: 20, description: "Fund a health camp" },
    ];
    return (
        <section className="py-20 w-full min-h-screen bg-linear-to-br from-blue-100 to-green-100 relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-12">
                    <div className="hide inline-flex items-center gap-2 mb-4 px-4 py-2 bg-white rounded-full">
                        <Sparkles className="h-5 w-5" />
                        <span className="text-sm font-semibold">Special Initiative</span>
                    </div>
                    <h2 className="hide text-3xl md:text-4xl font-bold mb-4">
                        💚 Gift a Smile Today
                    </h2>
                    <p className="hide text-lg text-gray-500 max-w-2xl mx-auto">
                        Your contribution can light up someone's day. Choose an amount and spread joy instantly.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                    {giftOptions.map((option, index) => (
                        <div className="hide" key={index}>
                            <div
                                className="relative p-6 hover:shadow-2xl transition-all duration-300 border-2 bg-white border-gray-300 overflow-hidden rounded-xl"
                            >
                                <div className="absolute left-8/12 bottom-8/12 bg-linear-to-br from-blue-100 to-green-100 w-40 h-40 rounded-full"></div>
                                <div className="absolute right-8/12 top-8/12 bg-linear-to-br from-blue-100 to-green-100 w-40 h-40 rounded-full"></div>
                                <div className="text-center pb-4">
                                    <div className="w-16 h-16 mx-auto mb-3 bg-linear-to-br from-blue-300 to-green-300 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <Heart className="h-8 w-8 text-white" />
                                    </div>
                                    <div className="text-2xl font-bold">₹{option.amount}</div>
                                    <div className="text-lg font-semibold text-green-700">
                                        {option.smiles} Smile{option.smiles > 1 ? "s" : ""}
                                    </div>
                                </div>
                                <div className="text-center space-y-4">
                                    <p className="text-sm text-gray-500">{option.description}</p>
                                    <button
                                        className="w-full relative z-10 flex gap-2 justify-center items-center bg-linear-to-br from-blue-300 to-green-300 p-2 text-white cursor-pointer hover:scale-105 transition-transform duration-300 rounded-xl"
                                        size="lg"
                                    >
                                        <Heart className="h-4 w-4" />
                                        <span>Gift Now</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default GiftASmile;
