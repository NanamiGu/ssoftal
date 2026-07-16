
import { MapPinned,Handshake,ShieldUser,Award  } from 'lucide-react';
const newLocal = [
    {
        icon: <MapPinned className="w-6 h-6" />,
        title: t("feature1Title"),
        description: t("feature1Desc"),
    },
    {
        icon: <Handshake className="w-6 h-6" />,
        title: t("feature2Title"),
        description: t("feature2Desc"),
    },
    {
        icon: <ShieldUser className="w-6 h-6" />,
        title: t("feature3Title"),
        description: t("feature3Desc"),
    },
    {
        icon: <Award className="w-6 h-6" />,
        title: t("feature4Title"),
        description: t("feature4Desc"),
    },
];
 const features = newLocal;
function WhyUs() {
    return (
        <>
        <section>
            <div>
            <div>
                <h1>Why choose SOFTEL?</h1>
                <p>From local expertise to ongoing support, we help organizations implement digital transformation with confidence, offering solutions designed to last and grow with your business.</p>
            </div>
            <div>
                {features.map((feature, index) => (
                    <div key={index}>
                        <div>
                            {feature.icon}
                        </div>
                        <h3>{feature.title}</h3>
                        <p>{feature.description}</p>
                    </div>
                ))}
            </div>
            </div>
        </section>
        </>
    )
    
}
export default WhyUs