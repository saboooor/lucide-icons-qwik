import { component$ } from '@qwik.dev/core';
import ChefHat from '../components/icons/ChefHat.qwik.js';

export default component$(() => {
  return (
    <>
      <h1>Lucide Icons</h1>
      <ChefHat size={56} role="img" title="Chef hat" />
    </>
  );
});
