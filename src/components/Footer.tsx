const Footer = () => {
  return (
    <footer className="bg-earth-primary text-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Ziva Kwawakabva</h3>
            <p className="text-white/80 leading-relaxed">
              Know where you come from. Helping communities reconnect with their roots 
              through healing, nature, and traditional wisdom.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Focus</h4>
            <ul className="space-y-2 text-white/80">
              <li>Roots & Origin Identification</li>
              <li>Community Trauma Healing</li>
              <li>Natural Law Appreciation</li>
              <li>Agroecology & Landscaping</li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <ul className="space-y-2 text-white/80">
              <li>📧 info@zivakwawakabva.org</li>
              <li>📱 Facebook: zkwawakabva</li>
              <li>🌍 Zimbabwe</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/20 pt-8 text-center text-white/60">
          <p>&copy; 2024 Ziva Kwawakabva Trust. All rights reserved. Built with love for our community.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;