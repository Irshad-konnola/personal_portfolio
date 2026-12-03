import Image from "next/image";
import Link from "next/link";

export function ProductPreview() {
  return (
    <fieldset className="product-preview">
      <legend className="sr-only">Explore products I have built</legend>
      <input
        className="preview-radio"
        type="radio"
        name="product-preview"
        id="preview-gym"
        defaultChecked
      />
      <label htmlFor="preview-gym">Gym operations</label>
      <input
        className="preview-radio"
        type="radio"
        name="product-preview"
        id="preview-cafe"
      />
      <label htmlFor="preview-cafe">Café service</label>
      <div className="preview-panel preview-panel-gym">
        <div className="preview-heading">
          <span>Built & operated by me</span>
          <span className="product-label">Tencio GMS</span>
        </div>
        <div className="preview-image preview-image-gym">
          <Image
            src="/projects/tencio-gms-dashboard.webp"
            alt="Tencio GMS dashboard in use at Altrex Fitness, with private information redacted"
            width={1500}
            height={676}
            sizes="(max-width: 760px) 90vw, 46vw"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className="preview-caption">
          <p>
            Software meets
            <br />
            <strong>the gym floor.</strong>
          </p>
          <Link href="/work/altrex-gms">Explore GMS</Link>
        </div>
        <p className="preview-footnote">
          First live deployment: Altrex Fitness, Malappuram.
        </p>
      </div>
      <div className="preview-panel preview-panel-cafe">
        <div className="preview-heading">
          <span>From a café visit to a product</span>
          <span className="product-label">Menu Hub</span>
        </div>
        <div className="preview-image preview-image-cafe">
          <Image
            src="/projects/menu.webp"
            alt="Tencio Menu Hub showing a café's available food and prices"
            width={580}
            height={1100}
            sizes="(max-width: 760px) 45vw, 22vw"
          />
          <div className="menu-observation">
            <span>The question that started it</span>
            <p>
              What’s on
              <br />
              the menu
              <br />
              <strong>today?</strong>
            </p>
          </div>
        </div>
        <div className="preview-caption">
          <p>
            A changing menu.
            <br />
            <strong>A simpler way to find it.</strong>
          </p>
          <Link href="/work/tencio-menu-hub">Explore Menu Hub</Link>
        </div>
        <p className="preview-footnote">
          Menus, availability and table-service workflows.
        </p>
      </div>
    </fieldset>
  );
}
