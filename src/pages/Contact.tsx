import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { Container, Button } from '../components/ui';
import { COMPANY_INFO } from '../data/constants';

export const Contact: React.FC = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Obter valores do i18n com proteção caso as chaves retornem string/undefined
  const servicesRaw = t('contact.page.services', { returnObjects: true });
  const services: string[] = Array.isArray(servicesRaw)
    ? (servicesRaw as string[])
    : typeof servicesRaw === 'string' && servicesRaw
    ? [servicesRaw]
    : [];

  const contactInfo = [
    {
      icon: Phone,
      label: t('contact.page.contactInfo.phone.label') || 'Telefone',
      value: COMPANY_INFO.contact.phone || (t('contact.page.contactInfo.phone.value') as string) || '+55 (11) 99999-9999',
      href: `tel:${COMPANY_INFO.contact.phone?.replace(/[^+0-9]/g, '') || ''}`
    },
    {
      icon: Mail,
      label: t('contact.page.contactInfo.email.label') || 'E-mail',
      value: COMPANY_INFO.contact.email || (t('contact.page.contactInfo.email.value') as string) || 'contato@nexusbiotox.com',
      href: `mailto:${COMPANY_INFO.contact.email || 'contato@nexusbiotox.com'}`
    },
    {
      icon: MapPin,
      label: t('contact.page.contactInfo.address.label') || 'Endereço',
      value: t('contact.page.contactInfo.address.value') || COMPANY_INFO.contact.location || '',
      href: '#'
    },
    {
      icon: Clock,
      label: t('contact.page.contactInfo.hours.label') || 'Horário',
      value: t('contact.page.contactInfo.hours.value') || '',
      href: '#'
    }
  ];

  const faqRaw = t('contact.page.faq.questions', { returnObjects: true });
  const faqQuestions: Array<{ question: string; answer: string } > = Array.isArray(faqRaw)
    ? (faqRaw as Array<{ question: string; answer: string }> )
    : [];

  const specializedRaw = t('contact.page.specializedService.features', { returnObjects: true });
  const specializedFeatures: string[] = Array.isArray(specializedRaw)
    ? (specializedRaw as string[])
    : typeof specializedRaw === 'string' && specializedRaw
    ? [specializedRaw]
    : [];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Exigir que todos os campos sejam preenchidos antes do envio
    const requiredFields: Array<keyof typeof formData> = ['name', 'email', 'company', 'phone', 'service', 'message'];
    const missing = requiredFields.filter((f) => !formData[f] || formData[f].trim() === '');

    if (missing.length > 0) {
      setFormStatus('error');
      setErrorMessage(t('contact.page.form.fillAll') || 'Por favor preencha todos os campos antes de enviar.');
      return;
    }

    setFormStatus('sending');

    // Primeiro tenta enviar para um endpoint interno (serverless/function) se existir
    try {
      const resp = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: COMPANY_INFO.contact.email || 'nexusbiotox.al@gmail.com',
          subject: `Contato NexusBioTox - ${formData.name}`,
          payload: formData
        })
      });

      if (resp.ok) {
        setFormStatus('success');
        setFormData({ name: '', email: '', company: '', phone: '', service: '', message: '' });
        return;
      }

      // Se não OK, cairá no fallback abaixo
      throw new Error('Endpoint retornou erro');
    } catch (err) {
      // Fallback: abrir o cliente de email do usuário com mailto:
      try {
        const subject = encodeURIComponent(`Contato NexusBioTox - ${formData.name}`);
        const bodyLines = [
          `Nome: ${formData.name}`,
          `E-mail: ${formData.email}`,
          `Empresa: ${formData.company}`,
          `Telefone: ${formData.phone}`,
          `Serviço de Interesse: ${formData.service}`,
          '',
          `Mensagem:`,
          `${formData.message}`
        ];
        const body = encodeURIComponent(bodyLines.join('\n'));
        const mailto = `mailto:${COMPANY_INFO.contact.email || 'nexusbiotox.al@gmail.com'}?subject=${subject}&body=${body}`;

        // Abre o cliente de e-mail do usuário
        window.location.href = mailto;

        setFormStatus('success');
        setFormData({ name: '', email: '', company: '', phone: '', service: '', message: '' });
        return;
      } catch (mailtoErr) {
        console.error('Erro ao abrir mailto fallback', mailtoErr);
        setFormStatus('error');
        setErrorMessage(t('contact.page.form.sendError') || 'Erro ao enviar o formulário. Tente novamente mais tarde.');
        return;
      }
    }
  };

  // WhatsApp business (placeholder) - se tiver número oficial, substitua
  const whatsappNumber = COMPANY_INFO.contact.phone || '+5582999853884';
  const whatsappHref = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`;

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-nexus-gradient text-white py-20">
        <Container>
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {t('contact.page.hero.title')} <span className="text-nexus-200">{t('contact.page.hero.titleHighlight')}</span>
            </h1>
            <p className="text-xl text-nexus-100 leading-relaxed">{t('contact.page.hero.description')}</p>
          </div>
        </Container>
      </section>

      {/* Contact Form and Info */}
      <section className="py-20 bg-nexus-50">
        <Container>
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold text-nexus-900 mb-6">{t('contact.page.form.title')}</h2>
                
                {formStatus === 'success' && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                      <span className="text-green-800 font-medium">{t('contact.page.form.successTitle')}</span>
                    </div>
                    <p className="text-green-700 text-sm mt-1">
                      {t('contact.page.form.successMessage')}
                    </p>
                  </div>
                )}

                {formStatus === 'error' && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                    <div className="flex items-center">
                      <AlertCircle className="w-5 h-5 text-red-600 mr-2" />
                      <span className="text-red-800 font-medium">{t('contact.page.form.errorTitle')}</span>
                    </div>
                    <p className="text-red-700 text-sm mt-1">
                      {errorMessage || t('contact.page.form.errorMessage')}
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-nexus-700 mb-2">
                        {t('contact.page.form.nameLabel')}
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-nexus-300 rounded-lg focus:ring-2 focus:ring-nexus-500 focus:border-nexus-500"
                        placeholder={t('contact.page.form.namePlaceholder')}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-nexus-700 mb-2">
                        {t('contact.page.form.emailLabel')}
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-nexus-300 rounded-lg focus:ring-2 focus:ring-nexus-500 focus:border-nexus-500"
                        placeholder={t('contact.page.form.emailPlaceholder')}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-nexus-700 mb-2">
                        {t('contact.page.form.companyLabel')}
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-nexus-300 rounded-lg focus:ring-2 focus:ring-nexus-500 focus:border-nexus-500"
                        placeholder={t('contact.page.form.companyPlaceholder')}
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-nexus-700 mb-2">
                        {t('contact.page.form.phoneLabel')}
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-nexus-300 rounded-lg focus:ring-2 focus:ring-nexus-500 focus:border-nexus-500"
                        placeholder={t('contact.page.form.phonePlaceholder')}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-nexus-700 mb-2">
                      {t('contact.page.form.serviceLabel')}
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-nexus-300 rounded-lg focus:ring-2 focus:ring-nexus-500 focus:border-nexus-500"
                    >
                      <option value="">{t('contact.page.form.servicePlaceholder')}</option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-nexus-700 mb-2">
                      {t('contact.page.form.messageLabel')}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-nexus-300 rounded-lg focus:ring-2 focus:ring-nexus-500 focus:border-nexus-500"
                      placeholder={t('contact.page.form.messagePlaceholder')}
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    disabled={formStatus === 'sending'}
                  >
                    {formStatus === 'sending' ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        {t('contact.page.form.sending')}
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        {t('contact.page.form.sendButton')}
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-bold text-nexus-900 mb-6">{t('contact.page.contactInfo.title')}</h3>
                <div className="space-y-4">
                  {contactInfo.map((info, index) => {
                    const Icon = info.icon as React.ComponentType<React.SVGProps<SVGSVGElement>>;
                    return (
                      <div key={index} className="flex items-start">
                        <div className="flex-shrink-0">
                          <Icon className="w-6 h-6 text-nexus-500 mt-1" aria-hidden="true" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-nexus-900">{info.label}</div>
                          {info.href ? (
                            <a href={info.href} className="text-sm text-nexus-600 hover:underline">
                              {info.value}
                            </a>
                          ) : (
                            <div className="text-sm text-nexus-600">{info.value}</div>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  <div className="mt-4">
                    <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center bg-nexus-green text-white px-3 py-2 rounded">
                      {/* WhatsApp icon is emoji placeholder */}
                      💬 WhatsApp Business
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-nexus-gradient text-white p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-4">{t('contact.page.specializedService.title')}</h3>
                <p className="text-nexus-100 mb-4">{t('contact.page.specializedService.description')}</p>
                <ul className="space-y-2 text-nexus-100">
                  {specializedFeatures.length > 0 ? (
                    specializedFeatures.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-nexus-200 mr-3" />
                        <span>{feature}</span>
                      </li>
                    ))
                  ) : (
                    <li className="text-nexus-100 text-sm">{t('contact.page.specializedService.empty') || 'Serviços especializados disponíveis mediante contato.'}</li>
                  )}
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-bold text-nexus-900 mb-4">{t('contact.page.otherInfo.title') || ''}</h3>
                <div className="space-y-3">
                  {/* adicionais: horário, endereço ou links */}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-nexus-900 mb-4">{t('contact.page.faq.title') || 'Perguntas Frequentes'}</h2>
            <p className="text-nexus-600 max-w-2xl mx-auto">{t('contact.page.faq.description') || ''}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            { /* Only render FAQ items if present (already handled acima), leave placeholder if empty */ }
            {faqQuestions.length === 0 && (
              <div className="p-6 text-center text-nexus-600">{t('contact.page.faq.noItems') || ''}</div>
            )}
          </div>
        </Container>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-nexus-50">
        <Container>
          {/* Se existir coordenadas/iframe no arquivo de tradução ou configuração, renderize o mapa aqui. */}
          {t('contact.page.map.embed') ? (
            <div className="w-full h-64 bg-gray-100 rounded">{/* embed map placeholder */}</div>
          ) : null}
        </Container>
      </section>
    </div>
  );
};

export default Contact;
