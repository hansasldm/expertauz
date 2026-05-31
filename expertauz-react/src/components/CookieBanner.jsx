import { useState, useEffect } from 'react';

const style = {
    banner: { position: 'fixed', bottom: 0, left: 0, right: 0, background: '#001C4C', color: '#A8BCDA', padding: '20px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 9999, boxShadow: '0 -4px 20px rgba(0,0,0,0.15)', gap: '20px', flexWrap: 'wrap' },
    text: { fontSize: '0.9rem', lineHeight: 1.5, flex: 1 },
    btn: { padding: '10px 24px', background: '#D82221', color: '#fff', border: 'none', borderRadius: '9999px', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem', whiteSpace: 'nowrap' }
};

export default function CookieBanner() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (!localStorage.getItem('cookieConsent')) setVisible(true);
    }, []);

    const accept = () => {
        localStorage.setItem('cookieConsent', 'true');
        setVisible(false);
    };

    if (!visible) return null;

    return (
        <div style={style.banner}>
            <p style={style.text}>We use cookies to improve your experience. By continuing to use this site, you agree to our use of cookies.</p>
            <button style={style.btn} onClick={accept}>Accept All</button>
        </div>
    );
}
