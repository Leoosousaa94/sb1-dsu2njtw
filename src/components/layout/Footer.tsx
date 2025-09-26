import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Heart, Shield, Award, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube, Globe, Star, Building, CircleCheck as CheckCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-white">Avyra</span>
                <p className="text-xs text-slate-400 font-medium">DIGITAL MARKETPLACE</p>
              </div>
            </div>
            
            <p className="text-slate-400 leading-relaxed mb-6 max-w-md">
              A plataforma líder em marketplace digital para criadores de conteúdo. 
              Transforme seu conhecimento em receita real.
            </p>

            {/* Certificações */}
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center space-x-2 bg-green-900/20 text-green-400 px-3 py-1 rounded-full border border-green-700">
                <Shield className="w-3 h-3" />
                <span className="text-xs font-medium">SSL Seguro</span>
              </div>
              <div className="flex items-center space-x-2 bg-blue-900/20 text-blue-400 px-3 py-1 rounded-full border border-blue-700">
                <Award className="w-3 h-3" />
                <span className="text-xs font-medium">ISO 27001</span>
              </div>
              <div className="flex items-center space-x-2 bg-purple-900/20 text-purple-400 px-3 py-1 rounded-full border border-purple-700">
                <CheckCircle className="w-3 h-3" />
                <span className="text-xs font-medium">GDPR</span>
              </div>
            </div>
          </div>

          {/* Links Úteis */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wide">
              Links Úteis
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/produtos"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Produtos
                </Link>
              </li>
              <li>
                <Link
                  to="/planos"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Planos
                </Link>
              </li>
              <li>
                <Link
                  to="/registrar"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Criar Conta
                </Link>
              </li>
              <li>
                <a
                  href="mailto:suporte@avyra.com"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Suporte
                </a>
              </li>
            </ul>
          </div>

          {/* Links Legais */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wide">
              Legal
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('Página de Termos em desenvolvimento');
                  }}
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Termos de Uso
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('Página de Privacidade em desenvolvimento');
                  }}
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Privacidade
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('Página de Cookies em desenvolvimento');
                  }}
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Cookies
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('Página de Reembolso em desenvolvimento');
                  }}
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Reembolso
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-sm text-slate-400">
              <span>© 2024 Avyra, Lda. Todos os direitos reservados.</span>
              <span>•</span>
              <span>NIPC: 123 456 789</span>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-slate-400">
              <span>Feito com</span>
              <Heart className="w-4 h-4 text-red-400" />
              <span>em Portugal</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};