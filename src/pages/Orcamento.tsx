import React, { useState } from 'react';
import { Container, Button } from '../components/ui';
import { useNavigate } from 'react-router-dom';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/constants';

export const Orcamento: React.FC = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    productType: '',
    tests: [] as string[],
    deadline: '',
    notes: ''
  });
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle'|'sending'|'success'|'error'>('idle');
  const [error, setError] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target as any;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files && e.target.files[0];
    setFile(f || null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // basic validation
    if (!form.name || !form.email || !form.productType) {
      setError('Por favor preencha os campos obrigatórios (Nome, E-mail e Tipo de Produto).');
      return;
    }

    setStatus('sending');
    try {
      const payload = new FormData();
      payload.append('name', form.name);
      payload.append('email', form.email);
      payload.append('phone', form.phone);
      payload.append('company', form.company);
      payload.append('productType', form.productType);
      payload.append('tests', JSON.stringify(form.tests));
      payload.append('deadline', form.deadline);
      payload.append('notes', form.notes);
      if (file) payload.append('file', file, file.name);

      const resp = await fetch('/api/send-quote', { method: 'POST', body: payload });
      if (!resp.ok) throw new Error('Erro no envio');

      setStatus('success');
      setTimeout(() => navigate('/contatos'), 1200);
    } catch (err) {
      console.error(err);
      setStatus('error');
      setError('Erro ao enviar solicitação. Tente novamente mais tarde.');
    }
  };

  return (
    <div className="pt-24">
      <section className="bg-nexus-gradient text-white py-20">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold">Solicite Seu Orçamento</h1>
            <p className="mt-2 text-nexus-100">Preencha o formulário abaixo com os detalhes do seu produto e precisamos que sua equipe entre em contato em até 24 horas úteis.</p>
          </div>
        </Container>
      </section>

      <section className="py-16 bg-gray-50">
        <Container>
          <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-lg">
            {status === 'success' && (
              <div className="bg-green-50 border border-green-200 p-4 rounded mb-4 flex items-center">
                <CheckCircle className="w-6 h-6 text-green-600 mr-2" />
                <div>
                  <div className="font-medium text-green-800">Solicitação enviada com sucesso</div>
                  <div className="text-sm text-green-700">Nossa equipe analisará e retornará em até 24 horas úteis.</div>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div className="bg-red-50 border border-red-200 p-4 rounded mb-4 flex items-center">
                <AlertCircle className="w-6 h-6 text-red-600 mr-2" />
                <div className="text-red-800">{error || 'Erro ao enviar a solicitação'}</div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nome *</label>
                  <input name="name" value={form.name} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">E-mail *</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                  <input name="phone" value={form.phone} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Empresa</label>
                  <input name="company" value={form.company} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Produto *</label>
                <input name="productType" value={form.productType} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Teste (se aplicável)</label>
                <select name="tests" multiple className="w-full px-4 py-3 border border-gray-200 rounded" onChange={(e) => {
                  const options = Array.from(e.target.selectedOptions).map(o => o.value);
                  setForm(prev => ({ ...prev, tests: options }));
                }}>
                  <option value="toxicidade-aguda">Toxicidade Aguda</option>
                  <option value="ecotoxicidade">Ecotoxicidade</option>
                  <option value="genotoxicidade">Genotoxicidade</option>
                  <option value="bioquimica">Análises Bioquímicas</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Prazo desejado</label>
                <input name="deadline" value={form.deadline} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Observações</label>
                <textarea name="notes" rows={4} value={form.notes} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Anexar arquivo (opcional)</label>
                <input type="file" onChange={handleFile} />
              </div>

              <div>
                <Button type="submit" variant="primary" size="lg" className="w-full" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Enviando...' : (
                    <><Send className="w-5 h-5 mr-2" /> Enviar Solicitação</>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Orcamento;
