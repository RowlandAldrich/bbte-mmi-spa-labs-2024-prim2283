import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      welcome: 'Welcome',
      homepage: 'Homepage',
      addTour: 'Add Tour',
      searchPlaceholder: 'Search tours...',
      login: 'Login',
      logout: 'Logout',
      register: 'Register',
      guest: 'Guest',
      noTours: "Ouch... there's no such tour!",
      price: 'Price',
      from: 'From',
      to: 'To',
      startTime: 'Start Time',
      username: 'Username',
      password: 'Password',
      noAccount: "Don't have an account? ",
      signUpHere: 'Sign up here',
      email: 'Email Adress',
      confirmPassword: 'Confirm password',
      createTour: 'Create Tour',
      editTour: 'Edit Tour',
      deleteTour: 'Delete Tour',
      tourName: 'Tour Name',
    },
  },
  hu: {
    translation: {
      welcome: 'Üdvözöljük',
      homepage: 'Főoldal',
      addTour: 'Új túra hozzáadása',
      searchPlaceholder: 'Túrák keresése...',
      login: 'Bejelentkezés',
      logout: 'Kijelentkezés',
      register: 'Regisztráció',
      guest: 'Vendég',
      noTours: 'Hoppá... nincs ilyen túra!',
      price: 'Ár',
      from: 'Indulás',
      to: 'Érkezés',
      startTime: 'Indulási idő',
      username: 'Felhasználónév',
      password: 'Jelszó',
      noAccount: 'Nincs accountod? ',
      signUpHere: 'Regisztrálj itt',
      email: 'Email-cím',
      confirmPassword: 'Jelszó megerősítése',
      createTour: 'Túra létrehozása',
      editTour: 'Túra modosítása',
      deleteTour: 'Túra törlése',
      tourName: 'Túra név',
    },
  },
  ro: {
    translation: {
      welcome: 'Bine ai venit',
      homepage: 'Pagina principală',
      addTour: 'Adaugă tur',
      searchPlaceholder: 'Caută tururi...',
      login: 'Autentificare',
      logout: 'Deconectare',
      register: 'Înregistrare',
      guest: 'Vizitator',
      noTours: 'Ups... nu există acest tur!',
      price: 'Preț',
      from: 'De la',
      to: 'Până la',
      startTime: 'Ora de plecare',
      username: 'Nume de utilizator',
      password: 'Parolă',
      noAccount: 'Nu aveți un cont? ',
      signUpHere: 'Înregistrați-vă aici',
      email: 'Adresă de email',
      confirmPassword: 'Confirmare parolă',
      createTour: 'Creează tur',
      editTour: 'Actualizează tur',
      deleteTour: 'Șterge tur',
      tourName: 'Nume tur',
    },
  },
};

const savedLanguage = localStorage.getItem('locale') || 'en';

i18n.use(initReactI18next).init({
  resources,
  lng: savedLanguage,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
