import { useCopy } from "@/i18n/use-copy";
const ink = "#3c3435";
const mutedInk = "#8a7c7e";
const paper = "#fbf8f6";
const panel = "#eee4e2";
const pale = "#decac9";
const workwear = "#514d4d";
const shadow = "#c9aeb0";
const red = "#e71f2e";
const yellow = "#f2be44";
const mono = '"IBM Plex Mono", monospace';

function WorkerHead({ x, y, facingLeft = false }: { x: number; y: number; facingLeft?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})${facingLeft ? " scale(-1 1)" : ""}`}>
      <path d="M4 13L5 22L13 23L13 15Z" fill="#ead4cc" />
      <path d="M2 7Q2 2 10 2L19 6L18 11L20 13L17 15Q16 20 11 20Q6 20 4 15L2 10Z" fill="#f5e3da" />
      <path d="M3 9L4 15L6 15L7 10M9 16L9 18L11 19" fill="none" strokeWidth="1.05" />
      <path d="M13.8 11H14.6" fill="none" strokeWidth="1.4" />
      <path d="M13 16L16 16" fill="none" strokeWidth=".8" />
      <path d="M1 7C1-2 7-8 15-7C21-6 24-1 23 6L26 8Q22 11 11 9L0 9Z" fill={paper} />
      <path d="M13-5Q17-1 17 5M5 7L21 8" fill="none" stroke={mutedInk} strokeWidth=".9" />
      <path d="M19 3L22 3.5" fill="none" stroke={red} strokeWidth="1.65" />
    </g>
  );
}

function Surveyor() {
  return (
    <g transform="translate(345 70)">
      <ellipse cx="15" cy="98" rx="26" ry="4.5" fill={shadow} stroke="none" opacity=".65" />
      <path
        d="M3 49Q14 47 26 51L25 70L26 91L20 95L14 92L13 73L10 90L3 94L-2 90L0 67Z"
        fill={workwear}
      />
      <path d="M-2 88L4 87L12 91L11 96L-3 97L-6 94Z" fill={ink} />
      <path d="M17 91L24 90L33 92L35 96L19 97L16 95Z" fill={ink} />
      <path d="M12 57L13 73M21 57L20 70L21 87" fill="none" stroke="#8f8182" strokeWidth="1" />
      <path d="M4 24L12 20L19 22L26 28L26 46L27 57L14 59L-1 54L-2 42L0 30Z" fill={paper} />
      <path d="M5 23L12 23L14 38L12 59L-1 54L-2 40L1 29Z" fill={red} />
      <path d="M18 22L21 24L26 29L25 46L27 57L17 59L18 39Z" fill={red} />
      <path
        d="M4 28L5 43L4 51M22 28L22 39M1 49L11 51M18 50L25 49"
        fill="none"
        stroke={paper}
        strokeWidth="2"
      />
      <WorkerHead x={2} y={1} />
      <path d="M4 29Q-3 29-5 38L-4 46Q-3 50 2 50L19 44L17 39L4 42L5 35" fill={red} />
      <path d="M0 32L-1 40M0 45L8 43" fill="none" stroke={paper} strokeWidth="1.5" />
      <path d="M14 40L20 36L25 37L26 41L18 45Z" fill="#f5e3da" />
      <path d="M25 34L36 27L47 30L40 46L22 47Z" fill={workwear} />
      <path d="M29 36L39 31L44 32" fill="none" stroke="#afa29f" strokeWidth="1" />
      <path d="M22 41L26 38L31 40L30 43L26 46L22 45Z" fill="#f5e3da" />
      <path d="M45 16L46 10M51 18L55 12M55 24L61 23" fill="none" stroke={red} strokeWidth="2" />
    </g>
  );
}

function SlotTechnician() {
  return (
    <g transform="translate(610 112)">
      <ellipse cx="26" cy="75" rx="47" ry="5.5" fill={shadow} stroke="none" opacity=".58" />
      <path
        d="M25 41L43 39Q53 44 49 56L43 64L57 61L60 65L55 72L37 74Q32 74 29 68L26 61L17 65L10 62L13 53Z"
        fill={workwear}
      />
      <path
        d="M41 51L33 57L28 66M47 60L41 66L52 65"
        fill="none"
        stroke="#8f8182"
        strokeWidth="1.1"
      />
      <path d="M15 59L21 62L17 71L4 74L1 72L5 68L11 66Z" fill={ink} />
      <path d="M53 63L60 60L66 62L67 68L62 74L54 74L51 71Z" fill={ink} />
      <path d="M9 18L17 15Q26 18 34 24L45 32L41 44L28 47L19 42L17 33L7 29Z" fill={paper} />
      <path
        d="M20 22L23 32L35 38L43 35M20 37L26 42"
        fill="none"
        stroke={mutedInk}
        strokeWidth="1.1"
      />
      <WorkerHead x={15} y={2} facingLeft />
      <path d="M13 27L11 37L3 48L-9 55L-12 51L-4 42L2 32L3 25" fill={paper} />
      <path d="M-10 50Q-14 50-17 54L-20 59L-16 62L-10 58L-7 53Z" fill="#f5e3da" />
      <path d="M34 27L35 34L28 45L18 51L14 48L21 39L24 31" fill={paper} />
      <path d="M19 49L15 54L9 55L7 51L14 46Z" fill="#f5e3da" />
      <path d="M-54 86L-15 57" fill="none" strokeWidth="3" />
      <path d="M-53 85L-16 57" fill="none" stroke="#c5b9b4" strokeWidth="1.05" />
      <path d="M-62 86Q-58 81-53 82L-48 84L-56 92L-65 96L-69 94Z" fill={red} />
      <path d="M67 67V63Q67 60 71 60H79Q83 60 83 63V68" fill="none" strokeWidth="1.3" />
      <path d="M63 66H89L90 78L85 81H65L62 78Z" fill={red} />
      <path d="M63 71H89M69 70V74M83 70V74" fill="none" strokeWidth="1.1" />
    </g>
  );
}

function VanWheel({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse rx="15" ry="16" fill="#4d494a" />
      <ellipse rx="7.7" ry="8.5" fill={panel} />
      <ellipse rx="3.2" ry="3.4" fill="#aaa1a1" stroke="none" />
    </g>
  );
}

function ServiceVan() {
  return (
    <g>
      <ellipse cx="536" cy="520" rx="123" ry="7" fill={shadow} stroke="none" />
      <path d="M624 417L655 417Q665 418 666 425L667 493L657 498L635 499Z" fill="#c6adae" />
      <path
        d="M625 405H496Q474 405 462 415L440 443L422 452Q415 457 414 467L412 495Q412 504 426 507H614Q635 506 642 493L647 427Q648 406 625 405Z"
        fill={paper}
      />
      <path
        d="M423 499L426 479L643 478L642 493Q634 506 614 507H426Q413 506 413 498Z"
        fill={panel}
      />
      <path d="M427 478H616M430 482H615" fill="none" stroke={red} strokeWidth="1.55" />
      <path
        d="M462 421H633M476 429L469 459L468 489M633 493L616 495M487 462H496M420 468H428"
        fill="none"
        stroke={mutedInk}
        strokeWidth="1.05"
      />
      <path
        d="M464 430L447 433L434 450L432 457L458 457Q464 457 465 451L471 432Q471 429 464 430Z"
        fill="#adabac"
      />
      <path d="M444 438L435 451M452 436L444 450" fill="none" stroke="#ccc7c8" strokeWidth="1.2" />
      <path d="M436 450L438 452L437 459L429 460L429 455Z" fill={workwear} />
      <path d="M415 466L423 466L421 478L414 479Z" fill="#ece4df" strokeWidth=".8" />
      <path d="M413 488L421 489L423 501L417 502L412 499Z" fill={workwear} />
      <path d="M602 420H640L640 493L601 493Z" fill={workwear} />
      <path d="M606 452H627V488H606Z" fill={pale} />
      <path d="M609 453H624V462H609ZM611 475H624V481H611Z" fill={paper} stroke="none" />
      <path d="M637 419L645 417L646 490L641 495L636 493Z" fill={panel} />
      <path d="M579 421Q579 418 583 418L601 420Q606 420 606 426V491L580 493Z" fill={paper} />
      <path
        d="M584 426V486M599 460L599 473M650 453H657"
        fill="none"
        stroke={mutedInk}
        strokeWidth="1.1"
      />
      <path
        d="M428 504Q430 483 444 483Q459 483 463 504M586 505Q587 484 602 484Q617 484 621 504"
        fill="none"
      />
      <VanWheel x={445} y={511} />
      <VanWheel x={602} y={511} />
      <text
        x="487"
        y="457"
        fontFamily={mono}
        fontSize="11.5"
        fontWeight="600"
        fill={ink}
        stroke="none"
      >
        SNABBPROV
      </text>
      <path d="M553 461L561 444" fill="none" stroke={red} strokeWidth="2.4" />
    </g>
  );
}

function DeliveryBox({
  x,
  y,
  width,
  height,
  marked = false,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  marked?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`} strokeWidth="1.25">
      <rect width={width} height={height} fill={marked ? red : panel} />
      <path d={`M2 2H${width - 2}`} stroke={paper} strokeWidth="1.1" />
      <rect x={width * 0.25} y="6" width={width * 0.5} height="3" fill={paper} stroke="none" />
    </g>
  );
}

function ReceivingRack() {
  const t = useCopy();
  return (
    <g>
      <path d="M818 505L823 356L830 349L984 349L996 358L997 506Z" fill="#e8dcda" stroke="none" />
      <path d="M840 502V364H986V501Z" fill="#f8f3f0" stroke="none" />
      <path d="M823 503V355Q823 351 829 351H980Q992 351 992 360V502" fill="none" strokeWidth="8" />
      <path
        d="M823 503V355Q823 351 829 351H980Q992 351 992 360V502"
        fill="none"
        stroke={yellow}
        strokeWidth="5"
      />
      <path d="M823 501V375M992 501V375" fill="none" stroke="#d4c4c0" strokeWidth="5" />
      <path
        d="M820 358L826 363M833 348L841 354M981 349L986 355M989 365L995 371"
        fill="none"
        strokeWidth="2.65"
      />
      <path
        d="M850 500V405H855V500M967 500V405H973V500M855 420H967V425H855ZM855 473H967V478H855Z"
        fill={pale}
      />
      <path d="M856 487H965M856 492H965" fill="none" stroke={mutedInk} strokeWidth="1" />
      <DeliveryBox x={864} y={393} width={38} height={27} />
      <DeliveryBox x={910} y={393} width={39} height={27} marked />
      <DeliveryBox x={866} y={446} width={39} height={27} />
      <DeliveryBox x={912} y={446} width={39} height={27} marked />
      <rect x="848" y="344" width="114" height="25" fill={paper} />
      <text
        x="905"
        y="361"
        textAnchor="middle"
        fontFamily={mono}
        fontSize="13"
        fill={ink}
        stroke="none"
      >
        {t("RECEIVING")}
      </text>
      <path d="M800 502H1023M986 498H1010" fill="none" stroke={mutedInk} strokeWidth="1" />
    </g>
  );
}

function PalletHandler() {
  return (
    <g>
      <path d="M691 508L885 508L859 531H666Z" fill="none" stroke={yellow} strokeWidth="1.65" />
      <ellipse cx="783" cy="519" rx="101" ry="4.9" fill={shadow} stroke="none" opacity=".6" />
      <g transform="translate(732 419)">
        <path d="M-8 45L4 47L9 64L14 83L23 89L23 93L10 94L5 90L-1 70L-10 60Z" fill={workwear} />
        <path d="M-10 47L-1 52L-6 62L-11 77L-18 90L-26 89L-25 84L-19 73L-18 60Z" fill={workwear} />
        <path d="M-23 84L-18 88L-18 93L-23 96L-31 96L-34 93L-28 89Z" fill={ink} />
        <path d="M8 88L14 88L19 90L26 90L28 94L24 96L9 96Z" fill={ink} />
        <path d="M-7 21L1 20L8 26L6 38L3 54L-3 55L-17 49L-14 35L-13 27Z" fill={paper} />
        <path
          d="M-9 27L-11 41M-12 44L-3 48M1 30L2 41"
          fill="none"
          stroke={mutedInk}
          strokeWidth="1"
        />
        <WorkerHead x={-4} y={1} />
        <path d="M-1 29L4 38L20 46L16 51L-3 44L-8 35" fill={paper} />
        <path d="M17 48L20 46L24 47L27 51L24 54L20 53Z" fill="#f5e3da" />
      </g>
      <g>
        <DeliveryBox x={775} y={481} width={35} height={27} />
        <DeliveryBox x={811} y={481} width={32} height={27} />
        <DeliveryBox x={791} y={459} width={39} height={22} />
        <path d="M759 470L770 499L778 508H859" fill="none" stroke={ink} strokeWidth="4.6" />
        <path d="M760 473L772 499L777 506H859V512L778 512L768 505L760 486" fill={red} />
        <path d="M780 506H856" fill="none" stroke={paper} strokeWidth="1.05" />
        <circle cx="778" cy="514" r="5" fill={workwear} />
        <circle cx="851" cy="514" r="5" fill={workwear} />
        <path d="M755 465L761 469L760 473L754 471Z" fill={ink} strokeWidth="1.1" />
      </g>
    </g>
  );
}

export function SnabbprovPlatformCrew() {
  return (
    <g stroke={ink} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <Surveyor />
      <SlotTechnician />
    </g>
  );
}

export function SnabbprovDelivery() {
  return (
    <g stroke={ink} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <ReceivingRack />
      <ServiceVan />
      <PalletHandler />
    </g>
  );
}
