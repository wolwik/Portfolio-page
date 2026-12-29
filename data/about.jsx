import linkIcon from "../src/assets/link-icon.png";

const about = [
  <>
    Cześć! Jestem Junior Fullstack Developerem i studiuję Elektroniczne
    Przetwarzanie Informacji na Uniwersytecie Jagiellońskim – kierunek łączący
    informatykę z projektowaniem i programowaniem usług informacyjnych. Zajmuję
    się tworzeniem aplikacji webowych, od projektu interfejsu aż do logiki
    biznesowej. Choć coraz częściej równie mocno co sam kod interesuje mnie to,
    co dzieje się wokół niego, czyli w kontenerach, na serwerach i w sieci.
  </>,

  <>
    Zaczynałam od własnego bloga i irytacji ograniczeniami gotowych CMS-ów. Chęć
    przejęcia pełnej kontroli nad stroną szybko przerodziła się w ciekawość, jak
    to wszystko działa „pod spodem”. Dziś obok samego programowania chętnie
    grzebię w Linuksie i ruchu sieciowym, zgłębiam zagadnienia infrastruktury
    IT, praktyki DevOps i wiedzę o cyberbezpieczeństwie. Większość wolnego czasu
    spędzam teraz w VS Code lub w terminalu.
  </>,

  <>
    W czasie wakacji miałam okazję sprawdzić swoje umiejętności w praktyce, a
    konkretniej na stażu Web & Cloud Engineer w{" "}
    <span className="font-black">Nokii</span>, gdzie pracowałam nad aplikacjami
    webowymi związanymi z monitoringiem CI/CD oraz zarządzaniem sprzętem
    laboratoryjnym. Poza tym od ponad roku działam w sekcji IT{" "}
    <a
      href="https://sfi.pl/pl"
      className="font-black"
      target="_blank"
      rel="noopener noreferrer"
    >
      Studenckiego Festiwalu Informatycznego
      <img src={linkIcon} alt="link-icon" className="inline h-[1em] ml-1" />
    </a>
    – podczas 21. edycji odpowiadałam za rozwój strony internetowej, wdrożenie
    nowego designu oraz interfejs festiwalowej gry „Seek”, która cieszyła się
    ogromną popularnością wśród uczestników.
  </>,

  <>
    Poza technologią zagłębiam się w kino i literaturę, które wymykają się
    oczywistym interpretacjom. Lubię też pisać i – ku rozpaczy moich sąsiadów –
    uczę się gry na gitarze elektrycznej.
  </>,
];

export default about;
