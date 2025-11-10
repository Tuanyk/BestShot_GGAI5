
import React from 'react';

const SocialIcon: React.FC<{ href: string, children: React.ReactNode }> = ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-green-500 transition-colors">
        {children}
    </a>
);


const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
            <div className="col-span-2 lg:col-span-1">
                <a href="#" className="flex items-center space-x-2">
                    <svg className="h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-2xl font-bold text-white">Best Shot</span>
                </a>
                <p className="mt-4 text-sm">The ultimate daily golf challenge.</p>
            </div>
            <div>
                <h3 className="text-sm font-semibold text-slate-300 tracking-wider uppercase">Product</h3>
                <ul className="mt-4 space-y-3">
                    <li><a href="#features" className="hover:text-white">Features</a></li>
                    <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
                    <li><a href="#download" className="hover:text-white">Download</a></li>
                </ul>
            </div>
             <div>
                <h3 className="text-sm font-semibold text-slate-300 tracking-wider uppercase">Company</h3>
                <ul className="mt-4 space-y-3">
                    <li><a href="#" className="hover:text-white">About Us</a></li>
                    <li><a href="#" className="hover:text-white">Careers</a></li>
                    <li><a href="#" className="hover:text-white">Press</a></li>
                </ul>
            </div>
             <div>
                <h3 className="text-sm font-semibold text-slate-300 tracking-wider uppercase">Legal</h3>
                <ul className="mt-4 space-y-3">
                    <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                    <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                </ul>
            </div>
        </div>
        <div className="mt-12 border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm">&copy; {new Date().getFullYear()} Best Shot, Inc. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
                <SocialIcon href="#">
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22.46,6C21.69,6.35 20.86,6.58 20,6.69C20.88,6.16 21.56,5.32 21.88,4.31C21.05,4.81 20.13,5.16 19.16,5.36C18.37,4.5 17.26,4 16,4C13.65,4 11.73,5.92 11.73,8.29C11.73,8.63 11.77,8.96 11.84,9.27C8.28,9.09 5.11,7.38 3,4.79C2.63,5.42 2.42,6.16 2.42,6.94C2.42,8.43 3.17,9.75 4.33,10.5C3.62,10.5 2.96,10.3 2.38,10C2.38,10 2.38,10 2.38,10.03C2.38,12.11 3.86,13.85 5.82,14.24C5.46,14.34 5.08,14.39 4.69,14.39C4.42,14.39 4.15,14.36 3.89,14.31C4.43,16.03 6.02,17.25 7.89,17.29C6.43,18.45 4.58,19.13 2.56,19.13C2.22,19.13 1.88,19.11 1.54,19.07C3.44,20.29 5.7,21 8.12,21C16,21 20.33,14.46 20.33,8.79C20.33,8.6 20.33,8.42 20.32,8.23C21.16,7.63 21.88,6.87 22.46,6Z" /></svg>
                </SocialIcon>
                <SocialIcon href="#">
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12,2A10,10 0 0,0 2,12C2,16.42 5.58,20 10,20C10.74,20 11.45,19.93 12.13,19.79C12.09,19.5 12.06,19.23 12.06,18.95C12.06,17.2 13.06,15.73 14.53,15.06C14.03,16.94 12.18,18.16 10.22,18.16C8.2,18.16 6.5,16.59 6.5,14.5C6.5,12.41 8.2,10.84 10.22,10.84C12.23,10.84 13.5,12.42 13.5,14.5C13.5,15.31 13.19,16.14 12.59,16.7C13.79,16.34 14.77,15.25 15.29,13.9C15.93,11.66 14.23,10.15 12.22,10.15C10.2,10.15 8.5,11.72 8.5,13.81C8.5,15.9 10.2,17.47 12.22,17.47C13.1,17.47 13.9,17.14 14.5,16.5C15.1,17.15 16.03,17.5 17,17.5C19.21,17.5 21,15.71 21,13.5C21,11.29 19.21,9.5 17,9.5C14.79,9.5 13,11.29 13,13.5C13,14.19 13.18,14.85 13.5,15.42C12.8,16.08 12,16.5 11.12,16.5C9.07,16.5 7.5,14.93 7.5,12.81C7.5,10.7 9.07,9.16 11.12,9.16C13.18,9.16 15.2,10.5 15.86,12.78C16.5,15.03 14.93,17.19 12.86,17.8C13.5,18.35 13.84,19.16 13.84,20.06C14.58,20.5 15.42,20.82 16.33,20.94C15.38,21.54 14.27,22 13.09,22C7.53,22 3.06,17.5 3.06,12C3.06,6.5 7.53,2 13.09,2C18.64,2 23.12,6.5 23.12,12C23.12,14.13 22.4,16.12 21.21,17.75C21.65,16.94 21.94,16 21.94,15.06C21.94,13.06 20.38,11.5 18.33,11.5C16.29,11.5 14.68,13.06 14.68,15.06C14.68,16.31 15.34,17.44 16.33,18.1C15.38,18.7 14.27,19.06 13.09,19.06C12.71,19.06 12.35,19.04 12,19C12,19.03 12,19.06 12,19.09C12,19.78 11.83,20.44 11.54,21.03C11.69,21.04 11.85,21.06 12,21.06C13.38,21.06 14.68,20.56 15.68,19.71C17.34,21.22 19.5,22 22,22C22,22 22,22 22,22" /></svg>
                </SocialIcon>
                <SocialIcon href="#">
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.011 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.156 0 2.75-.012 3.09-.06 4.156-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.156.06-2.75 0-3.09-.012-4.156-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.067-.06-1.407-.06-4.156 0-2.75.012-3.09.06-4.156.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 013.45 2.525c.636-.247 1.363-.416 2.427-.465C6.92 2.012 7.269 2 9.685 2h2.63zM12 9.75a4.25 4.25 0 100 8.5 4.25 4.25 0 000-8.5zM12 16a2.25 2.25 0 110-4.5 2.25 2.25 0 010 4.5zm6.25-8.25a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" clipRule="evenodd" /></svg>
                </SocialIcon>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
