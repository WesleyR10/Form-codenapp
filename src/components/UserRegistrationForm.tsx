import { JSX, useState } from 'react';
import { Formik, Form, Field, ErrorMessage, FormikHelpers } from 'formik';
import * as Yup from 'yup';
import InputMask from 'react-input-mask';
import { motion } from 'framer-motion';
import { UserFormData, SuccessMessageProps } from '@/types/form.types';
import './UserRegistrationForm.scss';

const validationSchema = Yup.object({
  nome: Yup.string()
    .min(2, 'Nome deve ter pelo menos 2 caracteres')
    .max(50, 'Nome deve ter no máximo 50 caracteres')
    .required('Nome é obrigatório'),
  email: Yup.string()
    .email('Digite um e-mail válido')
    .required('E-mail é obrigatório'),
  telefone: Yup.string()
    .matches(/^\(\d{2}\) \d{4,5}-\d{4}$/, 'Digite um telefone válido')
    .required('Telefone é obrigatório'),
  senha: Yup.string()
    .min(8, 'Senha deve ter pelo menos 8 caracteres')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Senha deve conter pelo menos uma letra minúscula, uma maiúscula e um número')
    .required('Senha é obrigatória'),
  confirmarSenha: Yup.string()
    .oneOf([Yup.ref('senha')], 'As senhas devem ser iguais')
    .required('Confirmação de senha é obrigatória'),
});

const initialValues: UserFormData = {
  nome: '',
  email: '',
  telefone: '',
  senha: '',
  confirmarSenha: '',
};

const SuccessMessage = ({ userData, onNewRegistration }: SuccessMessageProps): JSX.Element => (
  <motion.div
    className="success-container"
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <div className="success-icon">✅</div>
    <h2>Cadastro realizado com sucesso!</h2>
    <div className="success-details">
      <p><strong>Nome:</strong> {userData.nome}</p>
      <p><strong>E-mail:</strong> {userData.email}</p>
      <p><strong>Telefone:</strong> {userData.telefone}</p>
    </div>
    <button className="btn btn-primary" onClick={onNewRegistration}>
      Fazer novo cadastro
    </button>
  </motion.div>
);

function UserRegistrationForm(): JSX.Element {
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [submittedData, setSubmittedData] = useState<UserFormData | null>(null);

  const handleSubmit = (values: UserFormData, { setSubmitting, resetForm }: FormikHelpers<UserFormData>) => {
    setTimeout(() => {
      setSubmittedData(values);
      setIsSubmitted(true);
      setSubmitting(false);
      resetForm();
    }, 800);
  };

  const handleNewRegistration = () => {
    setIsSubmitted(false);
    setSubmittedData(null);
  };

  if (isSubmitted && submittedData) {
    return <SuccessMessage userData={submittedData} onNewRegistration={handleNewRegistration} />;
  }

  return (
    <div className="form-container">
      <Formik<UserFormData>
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        validateOnBlur
        validateOnChange
      >
        {({ isSubmitting, errors, touched }) => (
          <Form className="registration-form">
            <div className="form-group">
              <label htmlFor="nome">Nome completo</label>
              <Field
                type="text"
                id="nome"
                name="nome"
                className={`form-control ${errors.nome && touched.nome ? 'error' : ''}`}
                placeholder="Digite seu nome completo"
              />
              <ErrorMessage name="nome" component="div" className="error-message" />
            </div>

            <div className="form-group">
              <label htmlFor="email">E-mail</label>
              <Field
                type="email"
                id="email"
                name="email"
                className={`form-control ${errors.email && touched.email ? 'error' : ''}`}
                placeholder="Digite seu e-mail"
              />
              <ErrorMessage name="email" component="div" className="error-message" />
            </div>

            <div className="form-group">
              <label htmlFor="telefone">Telefone</label>
              <Field name="telefone">
                {({ field }: { field: any }) => (
                  <InputMask
                    {...field}
                    mask="(99) 99999-9999"
                    className={`form-control ${errors.telefone && touched.telefone ? 'error' : ''}`}
                    placeholder="(11) 99999-9999"
                  />
                )}
              </Field>
              <ErrorMessage name="telefone" component="div" className="error-message" />
            </div>

            <div className="form-group">
              <label htmlFor="senha">Senha</label>
              <Field
                type="password"
                id="senha"
                name="senha"
                className={`form-control ${errors.senha && touched.senha ? 'error' : ''}`}
                placeholder="Digite sua senha"
              />
              <ErrorMessage name="senha" component="div" className="error-message" />
            </div>

            <div className="form-group">
              <label htmlFor="confirmarSenha">Confirmar senha</label>
              <Field
                type="password"
                id="confirmarSenha"
                name="confirmarSenha"
                className={`form-control ${errors.confirmarSenha && touched.confirmarSenha ? 'error' : ''}`}
                placeholder="Confirme sua senha"
              />
              <ErrorMessage name="confirmarSenha" component="div" className="error-message" />
            </div>

            <motion.button
              type="submit"
              className="btn btn-primary btn-submit"
              disabled={isSubmitting}
              whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
              whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
            >
              {isSubmitting ? 'Cadastrando...' : 'Cadastrar'}
            </motion.button>
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default UserRegistrationForm;