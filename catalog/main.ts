import { mount } from 'svelte';
import '../src/styles.css';
import Catalog from './Catalog.svelte';

mount(Catalog, { target: document.getElementById('app')! });
