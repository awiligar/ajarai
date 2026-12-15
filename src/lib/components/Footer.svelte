<script>
  import { i18n } from '#lib/shared.svelte.ts'
  import BrandLogo from './BrandLogo.svelte'
  import LanguageSwitcher from './LanguageSwitcher.svelte'
</script>

<footer class="footer bg-base-300 p-10 sm:footer-horizontal">
  <aside>
    <BrandLogo class="h-25 w-25" />
    <p>
      © {new Date().getFullYear()}
      <br />
      <a class="link link-hover" href="/">{'ajarai.my.id'}</a>
    </p>
  </aside>
  <nav>
    <h6 class="merriweather footer-title">{i18n('services')}</h6>
    <a class="link link-hover" href="/academy">{i18n('academy')}</a>
    <a class="link link-hover" href="/advertisement">{i18n('advertisement')}</a>
  </nav>
  <nav>
    <h6 class="merriweather footer-title">{i18n('company')}</h6>
    <a class="link link-hover" href="/about-us">{i18n('aboutUs')}</a>
    <a class="link link-hover" href="/contact">{i18n('contact')}</a>
    <a class="link link-hover" href="/brand">{i18n('brand')}</a>
    <a class="link link-hover" href="/blog">{i18n('blog')}</a>
  </nav>
  <nav>
    <h6 class="merriweather footer-title">{i18n('legal')}</h6>
    <a class="link link-hover" href="/terms-of-service">{i18n('termsOfService')}</a>
    <a class="link link-hover" href="/privacy-policy">{i18n('privacyPolicy')}</a>
  </nav>
</footer>
<footer class="footer footer-center footer-horizontal bg-base-300 p-10 sm:footer-vertical">
  <aside></aside>
  <div>
    <LanguageSwitcher />
  </div>
</footer>
