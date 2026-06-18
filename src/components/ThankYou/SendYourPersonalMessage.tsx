import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';

const SendYourPersonalMessage = () => {
  const [amount, setAmount] = useState('');
  const [firstName, setFirstName] = useState('');
  const [setp, setStep] = useState(true);

  useEffect(() => {
    const firstName = localStorage.getItem('firstName');
    const amount = localStorage.getItem('amount');

    if (firstName) {
      setFirstName(firstName);
      setFieldValue('userName', firstName);
    }
    if (amount) {
      setAmount(amount);
    }
  }, [firstName, amount, setp]);

  const {
    handleSubmit,
    handleChange,
    handleBlur,
    touched,
    values,
    errors,
    isSubmitting,
    setFieldValue,
    resetForm,
    setSubmitting,
  } = useFormik({
    initialValues: {
      userName: '',
      message: '',
    },

    validationSchema: Yup.object({
      userName: Yup.string().matches(
        /^[a-zA-Z'. ]+$/,
        'Invalid characters in name'
      ),
      message: Yup.string().required('Message is required'),
    }),

    onSubmit: async (formValues) => {
      const body = [
        {
          Date: new Date().toUTCString(),
          'Donation Amount': amount || 0,
          Name: formValues.userName,
          Message: formValues.message,
        },
      ];

      await fetch(
        'https://hook.us1.make.com/dwr2pt3pplcw244v709b3bcb0mncjigd',
        {
          method: 'POST',
          body: JSON.stringify(body),
          headers: {
            'Content-Type': 'application/json',
          },
        }
      )
        .then(() => {
          setStep(false);
          if (typeof window !== 'undefined' && window !== undefined) {
            window.dataLayer = window.dataLayer || [];

            const data = {
              event: 'formsubmited',
            };

            window.dataLayer.push(data);
          }
          resetForm();
        })
        .catch((err) => console.log(err))
        .finally(() => {
          setSubmitting(false);
        });
    },
  });

  return (
    <div className="max-w-[753px] w-full mx-auto">
      <div
        className="mx-5 rounded-lg md:py-[70px] md:px-60px py-9 px-8 mt-50px"
        style={{
          background:
            'linear-gradient(180deg, rgba(30, 30, 30, 0.00) 63.87%, rgba(30, 30, 30, 0.74) 100%), linear-gradient(0deg, rgba(30, 30, 30, 0.00) 62.07%, rgba(30, 30, 30, 0.74) 100%), #0D2954',
        }}
      >
        {setp ? (
          <div className="flex flex-col md:gap-10 gap-6">
            <h3 className="text-white font-Montserrat md:text-2xl text-xl font-bold leading-140 text-center max-w-[504px] mx-auto">
              Send Your Personal Message to Ukraine's Defenders on the
              Frontlines:
            </h3>
            <div className="max-w-[80px] mx-auto md:hidden block">
              <img src="/assets/images/post.png" alt="" />
            </div>
            <div className="flex md:max-w-[544px] mx-auto w-full justify-between gap-4">
              <div className="md:max-w-[300px] w-full">
                <form
                  action=""
                  className="w-full flex flex-col gap-10px !p-0"
                  onSubmit={handleSubmit}
                >
                  <div>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-4 py-3 rounded text-sm font-normal leading-140 font-Montserrat outline-none text-base-900 placeholder:text-[#0D2954] placeholder:opacity-40"
                      name="userName"
                      id="userName"
                      value={values.userName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    {errors.userName && touched.userName && (
                      <p className="text-sm text-red-500">{errors.userName}</p>
                    )}
                  </div>
                  <div>
                    <textarea
                      placeholder="Type your message here*"
                      className="w-full px-4 py-3 rounded text-sm font-normal leading-140 font-Montserrat outline-none text-base-900 placeholder:text-[#0D2954] placeholder:opacity-40"
                      rows={4}
                      name="message"
                      id="message"
                      value={values.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    {errors.message && touched.message && (
                      <p className="text-sm text-red-500">{errors.message}</p>
                    )}
                  </div>
                  <button
                    type="submit"
                    disabled={
                      isSubmitting || !values.message || !!errors.userName
                    }
                    className="mt-14px py-4 px-8 disabled:bg-[#B9B9B9] text-15px font-bold uppercase font-Montserrat bg-yellow-900 text-[#012B58] tracking-[0.3px] leading-120 rounded-5px"
                  >
                    {isSubmitting ? 'Loading...' : 'send to ukraine'}
                  </button>
                </form>
              </div>
              <div className="max-w-[164px] md:block hidden">
                <img src="/assets/images/post.png" alt="" />
              </div>
            </div>
          </div>
        ) : (
          <div className="flex justify-center flex-col items-center md:gap-10 gap-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="46"
              height="42"
              viewBox="0 0 46 42"
              fill="none"
            >
              <path
                d="M33.7812 0.5C28.3327 0.5 24.832 4.33437 23 7.77943C21.168 4.33437 17.6673 0.5 12.2188 0.5C5.30411 0.5 0 6.19556 0 13.7496C0 21.9406 6.6452 27.5187 16.5684 35.9644C21.4273 40.0961 21.7395 40.4102 23 41.5C24.0287 40.6106 24.5981 40.0747 29.4316 35.9644C39.3548 27.5187 46 21.9406 46 13.7496C46 6.19565 40.6959 0.5 33.7812 0.5Z"
                fill="white"
              />
            </svg>
            <h3 className="text-white font-Montserrat md:text-2xl text-xl font-bold leading-140 text-center max-w-[504px] mx-auto">
              Thank you for sharing your heartfelt message. It's on its way to
              uplift the spirits of frontline soldiers in Ukraine.
            </h3>
            <button
              className="py-4 px-8 text-15px w-full min-[500px]:w-fit font-bold uppercase font-Montserrat bg-yellow-900 text-[#012B58] tracking-[0.3px] leading-120 rounded-5px"
              onClick={() => setStep(true)}
            >
              Submit another letter
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SendYourPersonalMessage;
