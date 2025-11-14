// postcss.config.mjs
import tailwind from '@tailwindcss/postcss';
import autoprefixer from 'autoprefixer';

export default {
  plugins: {
    [tailwind.name]: {},
    [autoprefixer.name]: {}
  }
};
