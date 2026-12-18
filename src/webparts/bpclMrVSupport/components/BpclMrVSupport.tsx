import * as React from "react";
import styles from "./BpclMrVSupport.module.scss";
import type { IBpclMrVSupportProps } from "./IBpclMrVSupportProps";
import {
  Carousel,
  Col,
  Container,
  Row,
  Nav,
  Card,
  Navbar,
  NavDropdown,
} from "react-bootstrap";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Loader from "../Services/Loader";

import NewsAnnouncement from "../assets/governance.jpg";
// import BDcelebration from '../assets/celebration-BD.png';
import GoldShild from "../assets/saftey-dashboard1.png";
import Savemoney from "../assets/saftey-dashboard2.png";
import ShortcutIcon from "../assets/shortcutsicon.png";
import BpclMrVSupportService, {
  INavigationMenuItem,
  IBusinessUnit,
  ISafetyDashBoardItem,
  ITestimonialItem,
  ISuccessStoryItem,
  IEmployeeGreetingItem,
  IWeeklyNoticeItem,
  IReckonerItem,
  //  IWelcomeBannerItem,
  IQuickLinkItem,
  ILateralMoveItem,
  IHolidayItem,
  IFavouriteLinkItem,
  ISafetyTipItem,
  ITeamOperatingPrincipleItem,
  IVissionMissionItem,
  ICorporateNewsItem,
  IBroadcastItem,
  IBusinessPlanItem,
} from "../Services/BpclMrVSupportService";
import ViewAllBusinessPlan from "./VIewAllBusinessPlan";
import ViewAllWeeklyNotices from "./ViewAllWeeklyNotices";
import ViewAllHolidayList from "./ViewAllHolidayList";

import ViewAllNews from "./ViewAllNews";
import ViewAllEvents from "./ViewAllEvents";
import ViewAllLateralMoves from "./ViewAllLateralMoves";
import ViewAllBroadcasts from "./ViewAllBroadcasts";
import ViewAllFavouriteLinks from "./ViewAllFavouriteLinks";
import ViewAllReckoners from "./ViewAllReckoners";

import MrBroadcastimage from "../assets/MR-broadcast.png";
import SafetyTipsimg from "../assets/safteytipesImage.png";
import TeamOperatingPrinciplesimg from "../assets/teamoperatingprinciplesImage.png";

const translations: any = {
  English: {
    safetyDashboard: "Safety Dashboard",
    successStories: "Success Stories",
    testimonials: "Testimonials",
    mrAnnouncementsBroadcastsEventsNews:
      "MR - Announcements, Broadcasts & Events, News & Announcements",
    newsAnnouncements: "News & Announcements",
    mrBroadcasts: "MR Broadcasts",
    mrEvents: "MR Events",
    weeklyNotices: "Weekly Notices",
    mrBusinessPlan: "MR Business Plan",
    holidayListQuickLinks: "Holiday List & Quick Links",
    lateralMoves: "Lateral Moves",
    holidayList: "Holiday List",
    quickLinks: "Quick Links",
    favouriteLinks: "My Shortcuts",
    safetyTips: "Safety Tips",
    teamOperatingPrinciples: "Team Operating Principles",
    lateralMovesholidaylistquicklinks:
      "Lateral Moves, Holiday List & Favourite Links",
    businessUnits: "Business Units",
    reckoners: "Reckoners",
    mrReports: "MR Reports",
  },

  Hindi: {
    safetyDashboard: "सुरक्षा डैशबोर्ड",
    successStories: "सफलता की कहानियाँ",
    testimonials: "प्रशंसापत्र",
    mrAnnouncementsBroadcastsEventsNews:
      "एमआर - घोषणाएँ, प्रसारण एवं कार्यक्रम, समाचार एवं घोषणाएँ",
    newsAnnouncements: "समाचार एवं घोषणाएँ",
    mrBroadcasts: "एमआर प्रसारण",
    mrEvents: "एमआर कार्यक्रम",
    weeklyNotices: "साप्ताहिक सूचनाएँ",
    mrBusinessPlan: "एमआर व्यवसाय योजना",
    holidayListQuickLinks: "छुट्टियों की सूची एवं त्वरित लिंक",
    lateralMoves: "लेटरल मूव्स",
    holidayList: "छुट्टियों की सूची",
    quickLinks: "त्वरित लिंक",
    favouriteLinks: "मेरे शॉर्टकट",
    safetyTips: "सुरक्षा सुझाव",
    teamOperatingPrinciples: "टीम संचालन सिद्धांत",
    lateralMovesholidaylistquicklinks:
      "लेटरल मूव्स, छुट्टियों की सूची एवं त्वरित लिंक",
    businessUnits: "बिजनेस यूनिट्स",
    reckoners: "रेकनर्स",
    mrReports: "एमआर रिपोर्ट्स",
  },

  Marathi: {
    safetyDashboard: "सुरक्षा डॅशबोर्ड",
    successStories: "यशोगाथा",
    testimonials: "प्रशंसापत्र",
    mrAnnouncementsBroadcastsEventsNews:
      "एमआर - घोषणा, प्रसारण व कार्यक्रम, बातम्या व घोषणा",
    newsAnnouncements: "बातम्या व घोषणा",
    mrBroadcasts: "एमआर प्रसारण",
    mrEvents: "एमआर कार्यक्रम",
    weeklyNotices: "साप्ताहिक सूचना",
    holidayListQuickLinks: "सुट्टी यादी व द्रुत दुवे",
    lateralMoves: "लेटरल मूव्ह्स",
    holidayList: "सुट्टी यादी",
    quickLinks: "द्रुत दुवे",
    favouriteLinks: "मेरे शॉर्टकट",
    safetyTips: "सुरक्षा सूचना",
    teamOperatingPrinciples: "टीम ऑपरेटिंग प्रिन्सिपल्स",
    lateralMovesholidaylistquicklinks:
      "लेटरल मूव्ह्स, सुट्टी यादी व द्रुत दुवे",

    businessUnits: "व्यवसाय युनिट्स",
    reckoners: "रेकनर्स",
    mrReports: "एमआर अहवाल",
  },
};

interface IVsupportState {
  directorCorner: any[];
  showModal: boolean;
  selectedItem: any;
  activeTab: string;
  isLoading: boolean;
  hoveredMenuId?: number;
  isMobileMenuOpen: boolean;
  showOverflowMenus: boolean;
  showViewAllNewsPage: boolean;
  showBroadcastPage: boolean;
  showViewAllFavouriteLinksPage: boolean;
  showViewAllReckonersPage: boolean;
  showViewAllQuickLinksPage: boolean;
  showViewAllEventsPage: boolean;
  navigationMenuItem: INavigationMenuItem[];
  businessUnits: IBusinessUnit[];
  // welcomeBanners: IWelcomeBannerItem[];
  testimonials: ITestimonialItem[];
  successStories: ISuccessStoryItem[];
  safetyDashBoard: ISafetyDashBoardItem[];
  quickLinks: IQuickLinkItem[];
  lateralMoves: ILateralMoveItem[];
  favouriteLinks: IFavouriteLinkItem[];
  holidays: IHolidayItem[];
  safetyTips: ISafetyTipItem[];
  teamOperatingPrinciples: ITeamOperatingPrincipleItem[];
  reckoners: IReckonerItem[];
  vissionMission: IVissionMissionItem[];
  employeeGreetings: IEmployeeGreetingItem[];
  businessPlan: IBusinessPlanItem[];
  weeklyNotices: IWeeklyNoticeItem[];
  showBusinessPlanPage: boolean;
  showWeeklyNoticesPage: boolean;
  showHolidayListPage: boolean;
  showLateralMovesPage: boolean;
  windowWidth: number;
  visibleMenus: INavigationMenuItem[];
  hiddenMenus: INavigationMenuItem[];

  corporateNews: ICorporateNewsItem[];
  events: ICorporateNewsItem[];
  broadcasts: IBroadcastItem[];

  showPreview: boolean;
  previewItem?: IBroadcastItem;
  showEventPreview: boolean;
  showNewsPreview: boolean;
  isBroadcastPaused: boolean;
  isEventPaused: boolean;
}

export default class Vsupport extends React.Component<
  IBpclMrVSupportProps,
  IVsupportState
> {
  private _service!: BpclMrVSupportService;
  private menuContainerRef = React.createRef<HTMLDivElement>();

  constructor(props: IBpclMrVSupportProps) {
    super(props);

    this._service = new BpclMrVSupportService(props.context);

    this.state = {
      isLoading: true,
      showBusinessPlanPage: false,
      showWeeklyNoticesPage: false,
      showHolidayListPage: false,
      showViewAllFavouriteLinksPage: false,
      showViewAllReckonersPage: false,
      showViewAllQuickLinksPage: false,
      showModal: false,
      selectedItem: null,
      activeTab: "safetydashboard",
      isMobileMenuOpen: false,
      showOverflowMenus: true,
      showViewAllNewsPage: false,
      showViewAllEventsPage: false,
      showLateralMovesPage: false,
      showBroadcastPage: false,
      directorCorner: [],
      businessUnits: [],
      navigationMenuItem: [],
      visibleMenus: [],
      hiddenMenus: [],
      // welcomeBanners: [],
      businessPlan: [],
      weeklyNotices: [],
      testimonials: [],
      successStories: [],
      safetyDashBoard: [],
      reckoners: [],
      quickLinks: [],
      lateralMoves: [],
      holidays: [],
      favouriteLinks: [],
      safetyTips: [],
      teamOperatingPrinciples: [],
      vissionMission: [],
      employeeGreetings: [],
      corporateNews: [],
      events: [],
      broadcasts: [],
      showEventPreview: false,
      hoveredMenuId: undefined,

      showNewsPreview: false,

      // Broadcast preview
      showPreview: false,
      previewItem: undefined,

      isBroadcastPaused: false,
      isEventPaused: false,

      windowWidth: window.innerWidth,
    };
  }

  private getMenuTitle = (menu: INavigationMenuItem): string => {
    const language = localStorage.getItem("MRLanguage") || "English";

    switch (language) {
      case "Hindi":
        return menu.TitleHindi || menu.Title;

      case "Marathi":
        return menu.TitleMarathi || menu.Title;

      default:
        return menu.Title;
    }
  };

  private getWeekNumber(dateString: string): number {
    const date = new Date(dateString);

    const startOfYear = new Date(date.getFullYear(), 0, 1);

    const days = Math.floor(
      (date.getTime() - startOfYear.getTime()) / (24 * 60 * 60 * 1000),
    );

    return Math.ceil((days + startOfYear.getDay() + 1) / 7);
  }

  public componentDidMount(): void {
    window.addEventListener("languageChanged", this.handleLanguageChange);

    window.addEventListener("resize", this.handleResize);

    void this.loadPageData();
  }

  public componentWillUnmount(): void {
    window.removeEventListener("languageChanged", this.handleLanguageChange);
    window.removeEventListener("resize", this.handleResize);
  }

  private async loadSafely<T>(
    sectionName: string,
    request: Promise<T>,
    fallback: T,
  ): Promise<T> {
    try {
      return await request;
    } catch (error) {
      console.error(`Failed to load ${sectionName}:`, error);
      return fallback;
    }
  }

  private async loadPageData(): Promise<void> {
    const startTime = performance.now();

    // Start navigation independently. It must not delay hiding the loader.
    void this.loadSafely(
      "Navigation Menu",
      this._service.getNavigationMenu(),
      [] as INavigationMenuItem[],
    ).then((navigationMenuItem) => {
      this.setState({ navigationMenuItem }, () => this.splitMenus());
    });

    // PHASE 1: Only News, Broadcasts and Events control the loader.
    const criticalStart = performance.now();

    const [
      // welcomeBanners,
      corporateNews,
      broadcasts,
      events,
    ] = await Promise.all([
      // this.loadSafely(
      //   "banner",
      //   this._service.getWelcomeBanners(),
      //   [] as IWelcomeBannerItem[]
      // ),

      this.loadSafely(
        "Corporate News",
        this._service.getCorporateNews(),
        [] as ICorporateNewsItem[],
      ),
      this.loadSafely(
        "Broadcasts",
        this._service.getBroadcasts(),
        [] as IBroadcastItem[],
      ),
      this.loadSafely(
        "Events",
        this._service.getEvents(),
        [] as ICorporateNewsItem[],
      ),
    ]);

    this.setState({
      // welcomeBanners,
      corporateNews,
      broadcasts,
      events,
      isLoading: false,
    });

    console.log(
      "News, Broadcasts and Events loaded:",
      (performance.now() - criticalStart).toFixed(2),
      "ms",
    );

    console.log(
      "Initial loader duration:",
      (performance.now() - startTime).toFixed(2),
      "ms",
    );

    // PHASE 2: Load the rest without blocking the initial page.
    void this.loadRemainingSections();
  }

  private async loadRemainingSections(): Promise<void> {
    const backgroundStart = performance.now();

    // Load remaining sections in UI order.
    // Each section updates the UI independently when its request completes.
    const tasks: Promise<void>[] = [
      // 1. Safety Dashboard
      this.loadSafely(
        "Safety Dashboard",
        this._service.getSafetyDashBoard(),
        [] as ISafetyDashBoardItem[],
      ).then((safetyDashBoard) => {
        this.setState({ safetyDashBoard });
      }),

      // 2. Success Stories
      this.loadSafely(
        "Success Stories",
        this._service.getSuccessStories(),
        [] as ISuccessStoryItem[],
      ).then((successStories) => {
        this.setState({ successStories });
      }),

      // 3. Testimonials
      this.loadSafely(
        "Testimonials",
        this._service.getTestimonials(),
        [] as ITestimonialItem[],
      ).then((testimonials) => {
        this.setState({ testimonials });
      }),

      // 4. Quick Links
      this.loadSafely(
        "Quick Links",
        this._service.getQuickLinks(),
        [] as IQuickLinkItem[],
      ).then((quickLinks) => {
        this.setState({ quickLinks });
      }),

      // 5. Birthday Section
      this.loadSafely(
        "Birthday Section",
        this._service.getEmployeeGreetings(),
        [] as IEmployeeGreetingItem[],
      ).then((employeeGreetings) => {
        this.setState({ employeeGreetings });
      }),

      // Reckoners
      this.loadSafely(
        "Reckoners",
        this._service.getReckoners(),
        [] as IReckonerItem[],
      ).then((reckoners) => {
        this.setState({ reckoners });
      }),

      // 7. Weekly Notices
      this.loadSafely(
        "Weekly Notices",
        this._service.getWeeklyNotices(),
        [] as IWeeklyNoticeItem[],
      ).then((weeklyNotices) => {
        this.setState({ weeklyNotices });
      }),

      // 8. Business Plan
      this.loadSafely(
        "Business Plan",
        this._service.getBusinessPlan(),
        [] as IBusinessPlanItem[],
      ).then((businessPlan) => {
        this.setState({ businessPlan });
      }),

      // 9. Lateral Moves
      this.loadSafely(
        "Lateral Moves",
        this._service.getLateralMoves(),
        [] as ILateralMoveItem[],
      ).then((lateralMoves) => {
        this.setState({ lateralMoves });
      }),

      // 10. Holiday List
      this.loadSafely(
        "Holidays",
        this._service.getHolidays(),
        [] as IHolidayItem[],
      ).then((holidays) => {
        this.setState({ holidays });
      }),

      // 11. Favourite Links
      this.loadSafely(
        "Favourite Links",
        this._service.getFavouriteLinks(),
        [] as IFavouriteLinkItem[],
      ).then((favouriteLinks) => {
        this.setState({ favouriteLinks });
      }),

      // 12. Safety Tips
      this.loadSafely(
        "Safety Tips",
        this._service.getSafetyTips(),
        [] as ISafetyTipItem[],
      ).then((safetyTips) => {
        this.setState({ safetyTips });
      }),

      // 13. Team Operating Principles
      this.loadSafely(
        "Team Operating Principles",
        this._service.getTeamOperatingPrinciples(),
        [] as ITeamOperatingPrincipleItem[],
      ).then((teamOperatingPrinciples) => {
        this.setState({ teamOperatingPrinciples });
      }),

      // 14. Vision and Mission
      this.loadSafely(
        "Vision and Mission",
        this._service.getVissionMission(),
        [] as IVissionMissionItem[],
      ).then((vissionMission) => {
        this.setState({ vissionMission });
      }),

      // 15. Business Units
      this.loadSafely(
        "Business Units",
        this._service.getBusinessUnits(),
        [] as IBusinessUnit[],
      ).then((businessUnits) => {
        this.setState({ businessUnits });
      }),
    ];

    await Promise.all(tasks);

    console.log(
      "All background sections loaded:",
      (performance.now() - backgroundStart).toFixed(2),
      "ms",
    );
  }

  private handleLanguageChange = (): void => {
    this.forceUpdate();
  };

  private handleResize = (): void => {
    this.setState({
      windowWidth: window.innerWidth,
    });

    this.splitMenus();
  };

  private splitMenus = (): void => {
    const parentMenus = this.state.navigationMenuItem.filter(
      (item) => !item.ParentId,
    );

    const container = this.menuContainerRef.current;

    if (!container || parentMenus.length === 0) {
      return;
    }

    // Reserve space for chevron button
    const availableWidth = container.clientWidth - 10;

    let usedWidth = 0;

    const visibleMenus: INavigationMenuItem[] = [];
    const hiddenMenus: INavigationMenuItem[] = [];

    const tempContainer = document.createElement("div");

    tempContainer.style.position = "absolute";
    tempContainer.style.visibility = "hidden";
    tempContainer.style.whiteSpace = "nowrap";
    tempContainer.style.top = "-9999px";

    document.body.appendChild(tempContainer);

    parentMenus.forEach((menu) => {
      const tempSpan = document.createElement("span");

      tempSpan.className = styles.menuItem;
      tempSpan.innerText = menu.Title;

      tempContainer.appendChild(tempSpan);

      // Add padding/margin buffer
      const menuWidth = tempSpan.offsetWidth + 10;

      if (usedWidth + menuWidth <= availableWidth) {
        visibleMenus.push(menu);
        usedWidth += menuWidth;
      } else {
        hiddenMenus.push(menu);
      }

      tempContainer.removeChild(tempSpan);
    });

    document.body.removeChild(tempContainer);

    this.setState({
      visibleMenus,
      hiddenMenus,
    });
  };

  // private toggleBroadcast = (): void => {
  //   this.setState(prevState => ({
  //     isBroadcastPaused: !prevState.isBroadcastPaused
  //   }));
  // };

  private toggleEvent = (): void => {
    this.setState((prevState) => ({
      isEventPaused: !prevState.isEventPaused,
    }));
  };

  private handleSubmenuPosition = (
    e: React.MouseEvent<HTMLDivElement>,
  ): void => {
    const menu = e.currentTarget as HTMLElement;

    const submenu = menu.querySelector(
      `.${styles.dropdownSubmenuMenu}`,
    ) as HTMLElement;

    if (!submenu) return;

    submenu.style.display = "block";
    submenu.style.visibility = "hidden";

    submenu.style.left = "100%";
    submenu.style.right = "auto";

    const rect = submenu.getBoundingClientRect();

    if (rect.right > window.innerWidth) {
      menu.classList.add(styles.openLeft);
    } else {
      menu.classList.remove(styles.openLeft);
    }

    submenu.style.display = "";
    submenu.style.visibility = "";
  };

  public render(): React.ReactElement<IBpclMrVSupportProps> {
    const selectedLanguage = localStorage.getItem("MRLanguage") || "English";
    const t = translations[selectedLanguage];

    if (this.state.showViewAllNewsPage) {
      return (
        <ViewAllNews
          {...this.props}
          onBack={() => this.setState({ showViewAllNewsPage: false })}
        />
      );
    }

    if (this.state.showBroadcastPage) {
      return (
        <ViewAllBroadcasts
          {...this.props}
          onBack={() => this.setState({ showBroadcastPage: false })}
        />
      );
    }
    if (this.state.showViewAllEventsPage) {
      return (
        <ViewAllEvents
          {...this.props}
          onBack={() => this.setState({ showViewAllEventsPage: false })}
        />
      );
    }

    if (this.state.showWeeklyNoticesPage) {
      return (
        <ViewAllWeeklyNotices
          {...this.props}
          onBack={() =>
            this.setState({
              showWeeklyNoticesPage: false,
            })
          }
        />
      );
    }
    if (this.state.showViewAllFavouriteLinksPage) {
      return (
        <ViewAllFavouriteLinks
          {...this.props}
          onBack={() =>
            this.setState({
              showViewAllFavouriteLinksPage: false,
            })
          }
        />
      );
    }

    if (this.state.showViewAllReckonersPage) {
      return (
        <ViewAllReckoners
          {...this.props}
          onBack={() =>
            this.setState({
              showViewAllReckonersPage: false,
            })
          }
        />
      );
    }

    if (this.state.showLateralMovesPage) {
      return (
        <ViewAllLateralMoves
          {...this.props}
          onBack={() =>
            this.setState({
              showLateralMovesPage: false,
            })
          }
        />
      );
    }

    if (this.state.showHolidayListPage) {
      return (
        <ViewAllHolidayList
          {...this.props}
          onBack={() =>
            this.setState({
              showHolidayListPage: false,
            })
          }
        />
      );
    }
    if (this.state.showBusinessPlanPage) {
      return (
        <ViewAllBusinessPlan
          {...this.props}
          onBack={() =>
            this.setState({
              showBusinessPlanPage: false,
            })
          }
        />
      );
    }

    const handleTitleRef = (text: string) => (el: HTMLElement | null) => {
      if (!el) return;

      setTimeout(() => {
        const isOverflowing = el.scrollWidth > el.clientWidth;

        if (isOverflowing) {
          el.setAttribute("title", text);
        } else {
          el.removeAttribute("title");
        }
      }, 0);
    };

    const isMobile = this.state.windowWidth <= 1024;

    const parentMenus = this.state.navigationMenuItem.filter(
      (item) => !item.ParentId,
    );

    const mobileMenus = [...parentMenus];

    /* IMPORTANT - use values calculated by splitMenus() */
    const visibleMenus = this.state.visibleMenus;
    const hiddenMenus = this.state.hiddenMenus;

    const getChildMenus = (parentId: number): INavigationMenuItem[] => {
      return this.state.navigationMenuItem.filter(
        (item) => item.ParentId?.Id === parentId,
      );
    };

    const renderChildMenus = (parentId: number): React.ReactNode => {
      const children = this.state.navigationMenuItem.filter(
        (item) => item.ParentId?.Id === parentId,
      );

      return children.map((child) => {
        const subChildren = this.state.navigationMenuItem.filter(
          (item) => item.ParentId?.Id === child.Id,
        );

        if (subChildren.length === 0) {
          return (
            <NavDropdown.Item
              key={child.Id}
              href={child.MenuUrl?.Url || "#"}
              target="_blank"
            >
              {child.Title}
            </NavDropdown.Item>
          );
        }

        return (
          <div
            key={child.Id}
            className={styles.dropdownSubmenu}
            onMouseEnter={this.handleSubmenuPosition}
          >
            <a
              className="dropdown-item dropdown-toggle"
              href="#"
              onClick={(e) => e.preventDefault()}
            >
              {child.Title}
            </a>

            <div className={styles.dropdownSubmenuMenu}>
              {renderChildMenus(child.Id)}
            </div>
          </div>
        );
      });
    };

    return (
      <section>
        <Loader show={this.state.isLoading} />
        <Navbar sticky="top" className={styles.mainNavbar}>
          <Container fluid>
            <div className={styles.menuContainer}>
              {/* MOBILE MENU */}
              {isMobile ? (
                <>
                  <div className={styles.mobileHeader}>
                    <h5 className={styles.mobileHeaderText}>Vsupport</h5>

                    <button
                      type="button"
                      className={styles.hamburgerBtn}
                      onClick={() =>
                        this.setState((prevState) => ({
                          showOverflowMenus: !prevState.showOverflowMenus,
                        }))
                      }
                    >
                      <i
                        className={`bi ${
                          this.state.showOverflowMenus ? "bi-x-lg" : "bi-list"
                        }`}
                      />
                    </button>
                  </div>

                  {this.state.showOverflowMenus && (
                    <div className={styles.mobileMenu}>
                      <Nav className={styles.mobileMenuNav}>
                        {mobileMenus.map((parentMenu) => {
                          const childMenus = getChildMenus(parentMenu.Id);

                          return (
                            <div key={parentMenu.Id}>
                              <Nav.Link
                                href={parentMenu.MenuUrl?.Url || "#"}
                                className={styles.menuItem}
                              >
                                {this.getMenuTitle(parentMenu)}
                              </Nav.Link>

                              {childMenus.length > 0 && (
                                <div style={{ paddingLeft: "20px" }}>
                                  {childMenus.map((child) => (
                                    <Nav.Link
                                      key={child.Id}
                                      href={child.MenuUrl?.Url || "#"}
                                      className={styles.menuItem}
                                    >
                                      • {this.getMenuTitle(child)}
                                    </Nav.Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </Nav>
                    </div>
                  )}
                </>
              ) : (
                <>
                  {/* DESKTOP MENU */}
                  <div className={styles.firstRow} ref={this.menuContainerRef}>
                    <Nav className={styles.menuNav}>
                      {visibleMenus.map((parentMenu) => {
                        const childMenus = getChildMenus(parentMenu.Id);

                        if (childMenus.length > 0) {
                          return (
                            // <NavDropdown
                            //   key={parentMenu.Id}
                            //   title={this.getMenuTitle(parentMenu)}
                            //   id={`menu-${parentMenu.Id}`}
                            //   className={styles.menuDropdown}
                            // >
                            <NavDropdown
                              key={parentMenu.Id}
                              id={`menu-${parentMenu.Id}`}
                              title={this.getMenuTitle(parentMenu)}
                              // className={styles.menuDropdown}
                              className={`${styles.menuDropdown} ${
                                parentMenu.Id ===
                                visibleMenus[visibleMenus.length - 1].Id
                                  ? styles.lastDropdown
                                  : ""
                              }`}
                              show={this.state.hoveredMenuId === parentMenu.Id}
                              onMouseEnter={() =>
                                this.setState({ hoveredMenuId: parentMenu.Id })
                              }
                              onMouseLeave={() =>
                                this.setState({ hoveredMenuId: undefined })
                              }
                            >
                              {renderChildMenus(parentMenu.Id)}
                            </NavDropdown>
                          );
                        }

                        return (
                          <Nav.Link
                            key={parentMenu.Id}
                            href={parentMenu.MenuUrl?.Url || "#"}
                            target="_blank"
                            className={styles.menuItem}
                          >
                            {this.getMenuTitle(parentMenu)}
                          </Nav.Link>
                        );
                      })}
                    </Nav>

                    {hiddenMenus.length > 0 && (
                      <button
                        type="button"
                        className={styles.chevronBtn}
                        onClick={() =>
                          this.setState((prev) => ({
                            showOverflowMenus: !prev.showOverflowMenus,
                          }))
                        }
                      >
                        <i
                          className={`bi ${
                            this.state.showOverflowMenus
                              ? "bi-chevron-up"
                              : "bi-chevron-down"
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {this.state.showOverflowMenus && hiddenMenus.length > 0 && (
                    <div className={styles.secondRow}>
                      <Nav className={styles.secondMenuNav}>
                        {hiddenMenus.map((parentMenu) => {
                          const childMenus = getChildMenus(parentMenu.Id);

                          if (childMenus.length > 0) {
                            return (
                              // <NavDropdown
                              //   key={parentMenu.Id}
                              //   title={this.getMenuTitle(parentMenu)}
                              //   id={`hidden-${parentMenu.Id}`}
                              //   className={styles.menuDropdown}
                              // >
                              <NavDropdown
                                key={parentMenu.Id}
                                id={`hidden-${parentMenu.Id}`}
                                title={this.getMenuTitle(parentMenu)}
                                className={styles.menuDropdown}
                                show={
                                  this.state.hoveredMenuId === parentMenu.Id
                                }
                                onMouseEnter={() =>
                                  this.setState({
                                    hoveredMenuId: parentMenu.Id,
                                  })
                                }
                                onMouseLeave={() =>
                                  this.setState({ hoveredMenuId: undefined })
                                }
                              >
                                {renderChildMenus(parentMenu.Id)}
                              </NavDropdown>
                            );
                          }

                          return (
                            <Nav.Link
                              key={parentMenu.Id}
                              href={parentMenu.MenuUrl?.Url || "#"}
                              target="_blank"
                              className={styles.menuItem}
                            >
                              {this.getMenuTitle(parentMenu)}
                            </Nav.Link>
                          );
                        })}
                      </Nav>
                    </div>
                  )}
                </>
              )}
            </div>
          </Container>
        </Navbar>

        <Container fluid className="px-4">
          {/* -----------First Row------- */}

          {/* ================= new design section 1 ================= */}

          <Row className="mt-4">
            <Col className="mt-lg-0 mt-3 col-lg col-md-12 col-sm-6 col-12">
              <div>
                {/* ----------newsannonuncements----------- */}
                <div className={styles.newsannounceBanner}>
                  <div className={styles.bannerTitle}>
                    <h4>{t.newsAnnouncements}</h4>
                    <span
                      className={styles.seeAll}
                      role="link"
                      tabIndex={0}
                      style={{ cursor: "pointer" }}
                      onClick={() => {
                        this.setState({
                          showViewAllNewsPage: true,
                        });
                      }}
                    >
                      See All
                    </span>
                  </div>

                  {this.state.corporateNews.length === 0 ? (
                    <div className={styles.noDataWrapperNewsAnnouncements}>
                      <p className={styles.noDataText}>No data to display</p>
                    </div>
                  ) : (
                    <Carousel controls={false} interval={8000} indicators>
                      {this.state.corporateNews.map((item) => (
                        <Carousel.Item key={item.Id}>
                          <div
                            className={styles.slide}
                            role="button"
                            tabIndex={0}
                            style={{ cursor: "pointer" }}
                            onClick={() => {
                              if (item.FileUrl) {
                                // Open PDF if available
                                window.open(item.FileUrl, "_blank");
                              } else if (item.ImageUrl) {
                                // Otherwise open the image
                                window.open(item.ImageUrl, "_blank");
                              }
                            }}
                          >
                            <img src={item.ImageUrl} alt={item.Title} />

                            <div className={styles.contentDiv}>
                              <div className={styles.announceContent}>
                                <h3
                                  className={styles.newsTitle}
                                  ref={handleTitleRef(item.Title)}
                                >
                                  {item.Title}
                                </h3>

                                <h6>
                                  {new Date(
                                    item.PublishedDate,
                                  ).toLocaleDateString("en-IN", {
                                    month: "long",
                                    year: "numeric",
                                  })}
                                </h6>
                              </div>
                            </div>
                          </div>
                        </Carousel.Item>
                      ))}
                    </Carousel>
                  )}
                </div>
              </div>
            </Col>
            {/* ----------newsannonuncements Ends----------- */}

            {/* ----------safetydashboard and MR businessPlan----------- */}
            <Col className="mt-lg-0 mt-3 col-lg col-md-12 col-sm-6 col-12">
              {/* safetydashboard */}
              <Col>
                <div>
                  {this.state.activeTab === "safetydashboard" &&
                    (this.state.safetyDashBoard.length > 0 ? (
                      (() => {
                        const latestItem = this.state.safetyDashBoard[0];

                        const formattedDate = latestItem.AFDaysDate
                          ? new Date(latestItem.AFDaysDate).toLocaleDateString(
                              "en-GB",
                            )
                          : "";

                        return (
                          <div className={styles.staticHighlightsWrapper}>
                            <div className={styles.bannerTitlelight}>
                              <h4>{t.safetyDashboard}</h4>
                            </div>

                            <div className={styles.staticHighlights}>
                              <div
                                className={`${styles.staticHighCard} col-5 sm-12`}
                              >
                                <img
                                  src={GoldShild}
                                  className={styles.staticImg}
                                  alt="Gold Shield"
                                />

                                <div>
                                  <h4 className={styles.staticTitle}>
                                    {latestItem.AFDCount} Days
                                  </h4>

                                  <p
                                    className={`${styles.staticDescription} mb-0`}
                                  >
                                    Accident Free Days
                                  </p>
                                </div>
                              </div>

                              <div
                                className={`${styles.staticHighCard} col-7 sm-12`}
                              >
                                <img
                                  src={Savemoney}
                                  className={styles.staticImg}
                                  alt="Save Money"
                                />

                                <div>
                                  <h4 className={styles.staticTitle}>
                                    {latestItem.AFManHours} Million Manhours
                                  </h4>

                                  <p
                                    className={`${styles.staticDescription} mb-0`}
                                  >
                                    Without Any Accident As On {formattedDate}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })()
                    ) : (
                      <div className={styles.noDataWrapper}>
                        <p className={styles.noDataText}>No data to display</p>
                      </div>
                    ))}
                </div>
              </Col>
              {/* MR Broadcasts */}

              <Col>
                <div className={styles.mrbroadcastWrapper}>
                  <div className={styles.bannerTitle}>
                    <h4>{t.mrBroadcasts}</h4>
                    <span
                      className={styles.seeAll}
                      role="link"
                      tabIndex={0}
                      style={{ cursor: "pointer" }}
                      onClick={() => {
                        this.setState({
                          showBroadcastPage: true,
                        });
                      }}
                    >
                      See All
                    </span>
                  </div>

                  {this.state.broadcasts && this.state.broadcasts.length > 0 ? (
                    this.state.broadcasts.slice(0, 3).map((item) => (
                      <div className={styles.mrbroadcastContent} key={item.Id}>
                        <a
                          href={item.FileUrl || undefined}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            textDecoration: "none",
                            color: "inherit",
                          }}
                          onClick={(e) => {
                            if (!item.FileUrl) {
                              e.preventDefault();
                            }
                          }}
                        >
                          <img
                            src={MrBroadcastimage}
                            className={styles.MrBroadcastImage}
                            alt="Mr broadcast"
                          />
                          <span className={styles.MrBroadcastText}>
                            {item.Title}
                          </span>
                        </a>
                      </div>
                    ))
                  ) : (
                    <div className={styles.mrbroadcastContent}>
                      <span className={styles.MrBroadcastText}>
                        No broadcasts available
                      </span>
                    </div>
                  )}
                </div>
              </Col>
            </Col>

            {/* ----------safetydashboard and MR businessPlan Ends----------- */}

            {/* ---------- Quick Links ---------- */}
            <Col className="mt-lg-0 mt-3 col-lg-3 col-md-12 col-sm-6 col-12">
              <div>
                <div className={styles.sideCard}>
                  <div className={styles.bannerTitlelight}>
                    <h4>{t.quickLinks}</h4>
                    {/* <a
                      className={styles.seeAlllight}
                      style={{ cursor: "pointer" }}
                      onClick={() =>
                        this.setState({
                          showViewAllQuickLinksPage: true,
                        })
                      }
                    >
                      See All
                    </a> */}
                  </div>

                  <div className={styles.quickLinksList}>
                    {this.state.quickLinks &&
                    this.state.quickLinks.length > 0 ? (
                      this.state.quickLinks.map((item) => (
                        <a
                          key={item.Id}
                          href={item.RedirectURL?.Url || "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.quickLinkItem}
                        >
                          <div className={styles.quickIcon}>
                            {item.ImageUrl ? (
                              <img
                                src={item.ImageUrl}
                                alt={item.Title}
                                // width="40"
                                // height="40"
                                width="35"
                                height="35"
                              />
                            ) : (
                              <i className="bi bi-stars" />
                            )}
                          </div>

                          <span>{item.Title}</span>
                        </a>
                      ))
                    ) : (
                      <div className={styles.noDataWrapper}>
                        <p className={styles.noDataText}>No data to display</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Col>
            {/* ---------- Quick Links Ends ---------- */}
          </Row>

          {/* -------------------First Row ENds------------------- */}

          {/* ================= Second row start ================= */}
          <Row className="mt-3">
            {/* <!-- ========== Start weekly notices Section ========== --> */}

            <Col xs={12} sm={6} md={6} lg={3} className="mt-lg-0 mt-3">
              <div className={styles.weeklyNoticesCarouselSection}>
                <Card className={styles.rowTwoCard}>
                  <Card.Header
                    className={`${styles.customCardHeader} d-flex justify-content-between align-items-center bg-white`}
                  >
                    <h3 className={styles.weeklyNoticeHeader}>
                      {t.weeklyNotices}
                    </h3>
                    {this.state.weeklyNotices.length > 0 && (
                      <a
                        className={styles.weeklyNoticesViewmore}
                        style={{ cursor: "pointer" }}
                        onClick={() =>
                          this.setState({
                            showWeeklyNoticesPage: true,
                          })
                        }
                      >
                        See All
                      </a>
                    )}
                  </Card.Header>
                  <Card.Body className="px-2 pb-2 pt-0">
                    {this.state.weeklyNotices &&
                    this.state.weeklyNotices.length > 0 ? (
                      <Carousel
                        indicators
                        controls={false}
                        interval={10000}
                        className={styles.governanceCarousel}
                      >
                        {this.state.weeklyNotices.map((item) => (
                          <Carousel.Item key={item.Id}>
                            <div
                              className={styles.bannerCard}
                              style={{ cursor: "pointer" }}
                              onClick={() => {
                                if (item.FileUrl) {
                                  window.open(item.FileUrl, "_blank");
                                }
                              }}
                            >
                              <div className={styles.leftContent}>
                                <div className={styles.NoticesleftCard}>
                                  <h3 className={styles.NoticesName}>
                                    Week #
                                    {this.getWeekNumber(item.DateReleased)}
                                  </h3>

                                  <p className={styles.NoticesDate}>
                                    {new Date(
                                      item.DateReleased,
                                    ).toLocaleDateString("en-GB", {
                                      day: "2-digit",
                                      month: "long",
                                      year: "numeric",
                                    })}
                                  </p>
                                </div>

                                <div className={styles.rightContent}>
                                  <h3 className={styles.title}>
                                    {t.weeklyNotices}#
                                    {this.getWeekNumber(item.DateReleased)}
                                  </h3>

                                  <p
                                    className={styles.desc}
                                    style={{ WebkitLineClamp: 3 }}
                                    title={item.Title}
                                  >
                                    {item.Title}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </Carousel.Item>
                        ))}
                      </Carousel>
                    ) : (
                      <div className={styles.noDataWrapper}>
                        <p className={styles.noDataText}>No data to display</p>
                      </div>
                    )}
                  </Card.Body>
                </Card>
              </div>
            </Col>
            {/* <!-- ========== End weekly notices Section ========== --> */}

            {/* <!-- ========== Start MR Reports Section ========== --> */}
            {/* <Col xs={12} sm={6} md={3} className="mt-md-0  mt-3"> */}
            <Col xs={12} sm={6} md={6} lg={3} className="mt-lg-0 mt-3">
              <div className={styles.weeklyNoticesCarouselSection}>
                <Card className={styles.rowTwoCard}>
                  <Card.Header
                    className={`${styles.customCardHeader} d-flex justify-content-between align-items-center bg-white`}
                  >
                    {" "}
                    <h3 className={styles.weeklyNoticeHeader}>{t.mrReports}</h3>
                    {this.state.weeklyNotices.length > 0 && (
                      <a
                        className={styles.weeklyNoticesViewmore}
                        style={{ cursor: "pointer" }}
                        onClick={() =>
                          this.setState({
                            showBusinessPlanPage: true,
                          })
                        }
                      >
                        See All
                      </a>
                    )}
                  </Card.Header>
                  <Card.Body className="px-2 pb-2 pt-0">
                    {this.state.businessPlan &&
                    this.state.businessPlan.length > 0 ? (
                      <Carousel
                        indicators
                        controls={false}
                        interval={12000}
                        className={styles.businessPlanCarousel}
                      >
                        {this.state.businessPlan.map((item) => (
                          <Carousel.Item key={item.Id}>
                            <a
                              href="#"
                              className="text-decoration-none"
                              onClick={(e) => {
                                e.preventDefault();

                                if (item.FileUrl) {
                                  window.open(
                                    item.FileUrl,
                                    "_blank",
                                    "noopener,noreferrer",
                                  );
                                }
                              }}
                            >
                              <div className={styles.bannerCard}>
                                <div className={styles.leftContent}>
                                  <img
                                    src={`${this.props.context.pageContext.web.absoluteUrl}/SiteAssets/Images/MRBusinessPlan.png`}
                                    alt="Business Plan"
                                    className={styles.profileImg}
                                  />

                                  <div className={styles.rightContent}>
                                    <h3 className={styles.title}>
                                      {t.mrBusinessPlan}
                                    </h3>

                                    <p
                                      className={styles.desc}
                                      style={{ WebkitLineClamp: 3 }}
                                      title={item.Title}
                                    >
                                      {item.Title}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </a>
                          </Carousel.Item>
                        ))}
                      </Carousel>
                    ) : (
                      <div className={styles.noDataWrapper}>
                        <p className={styles.noDataText}>No data to display</p>
                      </div>
                    )}
                  </Card.Body>
                </Card>
              </div>
            </Col>
            {/* <!-- ========== End MR Reports Section ========== --> */}

            {/* ---------- Start Reckoners Section ---------- */}
            {/* <Col xs={12} sm={6} md={3} className="mt-md-0  mt-3"> */}
            <Col xs={12} sm={6} md={6} lg={3} className="mt-lg-0 mt-3">
              <div className={styles.weeklyNoticesCarouselSection}>
                <Card className={styles.rowTwoCard}>
                  <Card.Header
                    className={`${styles.customCardHeader} d-flex justify-content-between align-items-center bg-white`}
                  >
                    <h3 className={styles.weeklyNoticeHeader}>{t.reckoners}</h3>
                    <a
                      className={styles.weeklyNoticesViewmore}
                      style={{ cursor: "pointer" }}
                      onClick={() =>
                        this.setState({
                          showViewAllReckonersPage: true,
                        })
                      }
                    >
                      See All
                    </a>
                  </Card.Header>

                  <Card.Body className="px-2 pb-2 pt-2">
                    <div className={styles.reckonersListArea}>
                      {this.state.reckoners.length > 0 ? (
                        this.state.reckoners.map((item) => (
                          <a
                            key={item.Id}
                            href={item.RedirectURL?.Url || undefined}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.reckonersListRow}
                            style={{
                              textDecoration: "none",
                              color: "inherit",
                              cursor: item.RedirectURL?.Url
                                ? "pointer"
                                : "default",
                            }}
                            onClick={(e) => {
                              if (!item.RedirectURL?.Url) {
                                e.preventDefault();
                              }
                            }}
                          >
                            <span>
                              <i
                                className={
                                  item.IconClass || "bi bi-window-stack"
                                }
                              />
                              {item.Title}
                            </span>

                            <i className="bi bi-chevron-right" />
                          </a>
                        ))
                      ) : (
                        <div className={styles.noDataWrapper}>
                          <p className={styles.noDataText}>
                            No data to display
                          </p>
                        </div>
                      )}
                    </div>
                  </Card.Body>
                </Card>
              </div>
            </Col>
            {/* ---------- End Reckoners Section ---------- */}

            {/* <!-- ========== Start My Shortcuts Section ========== --> */}

            {/* <Col xs={12} sm={6} md={3} className="mt-md-0  mt-3"> */}
            <Col xs={12} sm={6} md={6} lg={3} className="mt-lg-0 mt-3">
              <div className={styles.weeklyNoticesCarouselSection}>
                <Card className={styles.rowTwoCard}>
                  <Card.Header
                    className={`${styles.customCardHeader} d-flex justify-content-between align-items-center bg-white`}
                  >
                    <h3 className={styles.weeklyNoticeHeader}>My Shortcuts</h3>

                    <a
                      className={styles.weeklyNoticesViewmore}
                      style={{ cursor: "pointer" }}
                      onClick={() =>
                        this.setState({
                          showViewAllFavouriteLinksPage: true,
                        })
                      }
                    >
                      See All
                    </a>
                  </Card.Header>

                  <Card.Body className="px-2 pb-2 pt-2">
                    <div className={styles.reckonersListArea}>
                      {this.state.favouriteLinks.length > 0 ? (
                        this.state.favouriteLinks.slice(0, 3).map((item) => (
                          <a
                            key={item.Id}
                            href={item.RedirectURL?.Url || undefined}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.myShortcutsListRow}
                            style={{
                              textDecoration: "none",
                              color: "inherit",
                              cursor: item.RedirectURL?.Url
                                ? "pointer"
                                : "default",
                            }}
                            onClick={(e) => {
                              if (!item.RedirectURL?.Url) {
                                e.preventDefault();
                              }
                            }}
                          >
                            <span>
                              {/* <i className="bi bi-link-45deg me-2" /> */}
                              <img src={ShortcutIcon} width="30" height="30" />
                              {item.Title}
                            </span>

                            <i className="bi bi-chevron-right" />
                          </a>
                        ))
                      ) : (
                        <div className={styles.noDataWrapper}>
                          <p className={styles.noDataText}>
                            No data to display
                          </p>
                        </div>
                      )}
                    </div>
                  </Card.Body>
                </Card>
              </div>
            </Col>

            {/* <!-- ========== End My Shortcuts Section ========== --> */}
          </Row>
          {/* ================= Second row end ================= */}

          {/* ================= 3th row ================= */}

          {/* -------------Safety tips and Team Operating Principles ----------- */}

          <Row className="mt-3">
            {/* safety tips */}
            <Col className="mt-2">
              <div className={styles.SafetyTipsCarouselSection}>
                <Card className={styles.SafetyTipsCarouselSectionCard}>
                  <Card.Header
                    className={styles.SafetyTipsCarouselSectionHeader}
                  >
                    <h3 className={styles.title}>{t.safetyTips}</h3>
                  </Card.Header>
                  <Card.Body>
                    {this.state.safetyTips &&
                    this.state.safetyTips.length > 0 ? (
                      <Carousel
                        indicators
                        controls={false}
                        interval={120000}
                        className={styles.safetyTipsCarousel}
                      >
                        {this.state.safetyTips.map((item) => (
                          <Carousel.Item key={item.Id}>
                            <a
                              href="#"
                              onClick={(e) => {
                                e.preventDefault();
                                if (item.FileUrl) {
                                  window.open(
                                    item.FileUrl,
                                    "_blank",
                                    "noopener,noreferrer",
                                  );
                                }
                              }}
                              className="text-decoration-none"
                            >
                              <div className={styles.safetyTipsCarouselItem}>
                                <div>
                                  <img
                                    src={SafetyTipsimg}
                                    className={styles.safetyTipsitemImage}
                                    alt="Safety Tips"
                                  />
                                </div>
                                <div className={styles.rightContent}>
                                  <p
                                    className={styles.desc}
                                    style={{ WebkitLineClamp: 3 }}
                                    ref={(el) => {
                                      if (el) {
                                        setTimeout(() => {
                                          const isOverflowing =
                                            el.scrollHeight > el.clientHeight;

                                          if (isOverflowing) {
                                            el.setAttribute(
                                              "title",
                                              el.innerText,
                                            );
                                          } else {
                                            el.removeAttribute("title");
                                          }
                                        }, 0);
                                      }
                                    }}
                                  >
                                    {item.Description}
                                  </p>
                                </div>
                              </div>
                            </a>
                          </Carousel.Item>
                        ))}
                      </Carousel>
                    ) : (
                      <div className={styles.noDataWrapper}>
                        <p className={styles.noDataText}>No data to display</p>
                      </div>
                    )}
                  </Card.Body>
                </Card>
              </div>
            </Col>
            {/* team operating */}
            <Col className="mt-2">
              <div className={styles.SafetyTipsCarouselSection}>
                <Card className={styles.SafetyTipsCarouselSectionCard}>
                  <Card.Header
                    className={styles.SafetyTipsCarouselSectionHeader}
                  >
                    <h3 className={styles.title}>
                      {t.teamOperatingPrinciples}
                    </h3>
                  </Card.Header>
                  <Card.Body>
                    {this.state.teamOperatingPrinciples &&
                    this.state.teamOperatingPrinciples.length > 0 ? (
                      <Carousel
                        indicators
                        controls={false}
                        interval={120000}
                        className={styles.safetyTipsCarousel}
                      >
                        {this.state.teamOperatingPrinciples.map((item) => (
                          <Carousel.Item key={item.Id}>
                            <a
                              href="#"
                              onClick={(e) => {
                                e.preventDefault();
                                if (item.FileUrl) {
                                  window.open(
                                    item.FileUrl,
                                    "_blank",
                                    "noopener,noreferrer",
                                  );
                                }
                              }}
                              className="text-decoration-none"
                            >
                              <div className={styles.safetyTipsCarouselItem}>
                                <div>
                                  <img
                                    src={TeamOperatingPrinciplesimg}
                                    className={styles.safetyTipsitemImage}
                                    alt="Team Operating Principles"
                                  />
                                </div>
                                <div className={styles.rightContent}>
                                  <p
                                    className={styles.desc}
                                    style={{ WebkitLineClamp: 3 }}
                                    ref={(el) => {
                                      if (el) {
                                        setTimeout(() => {
                                          const isOverflowing =
                                            el.scrollHeight > el.clientHeight;

                                          if (isOverflowing) {
                                            el.setAttribute(
                                              "title",
                                              el.innerText,
                                            );
                                          } else {
                                            el.removeAttribute("title");
                                          }
                                        }, 0);
                                      }
                                    }}
                                  >
                                    {item.Description}
                                  </p>
                                </div>
                              </div>
                            </a>
                          </Carousel.Item>
                        ))}
                      </Carousel>
                    ) : (
                      <div className={styles.noDataWrapper}>
                        <p className={styles.noDataText}>No data to display</p>
                      </div>
                    )}
                  </Card.Body>
                </Card>
              </div>
            </Col>
          </Row>

          {/* -------------Safety tips and Team Operating Principles Ends ----------- */}

          {/* ================= 3th row Ends================= */}

          {/* <!-- ========== Start 4th row Section ========== --> */}

          <Row className={` ${styles.blueBg} py-5 px-3 my-4`}>
            {/* <!-- ========== Start MR Events Section ========== --> */}

            <Col className="mt-lg-0 mt-3 col-lg col-md-12 col-sm-6 col-12">
              <Card className={styles.rowFourthCard}>
                <Card.Header
                  className={`${styles.customCardHeader} d-flex justify-content-between align-items-center bg-white`}
                >
                  <h3 className={styles.weeklyNoticeHeader}>{t.mrEvents}</h3>
                  <a
                    className={styles.weeklyNoticesViewmore}
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      this.setState({
                        showViewAllEventsPage: true,
                      });
                    }}
                  >
                    See All
                  </a>
                </Card.Header>
                <Card.Body className="p-1">
                  <div className={styles.eventsBanner}>
                    {/* <div className={styles.bannerTitle}> */}
                    {/* <h4>{t.mrEvents}</h4> */}
                    {/* <span
                    className={styles.seeAll}
                    role="link"
                    tabIndex={0}
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      this.setState({
                        showViewAllEventsPage: true,
                      });
                    }}
                  >
                    See All
                  </span> */}
                    {/* </div> */}

                    {this.state.events.length === 0 ? (
                      <div className={styles.noDataWrapper}>
                        <p className={styles.noDataText}>No data to display</p>
                      </div>
                    ) : (
                      <div className={styles.verticalEventMarqueeWrapper}>
                        <div
                          className={styles.eventVerticalMarquee}
                          style={{
                            animationPlayState: this.state.isEventPaused
                              ? "paused"
                              : "running",
                          }}
                        >
                          {[...this.state.events, ...this.state.events].map(
                            (item, index) => (
                              <div
                                key={`${item.Id}-${index}`}
                                className={styles.marqueeItem}
                                role="button"
                                tabIndex={0}
                                style={{ cursor: "pointer" }}
                                onClick={() => {
                                  if (item.FileUrl) {
                                    // Open PDF if available
                                    window.open(item.FileUrl, "_blank");
                                  } else if (item.ImageUrl) {
                                    // Otherwise open the image
                                    window.open(item.ImageUrl, "_blank");
                                  }
                                }}
                              >
                                <img
                                  src={item.ImageUrl}
                                  alt={item.Title}
                                  // onError={(e) => {
                                  //   e.currentTarget.src = "/SiteAssets/default-event.jpg";
                                  // }}
                                />

                                <div className={styles.eventContent}>
                                  {/* 🔹 Floating Like Badge (Top Right) */}

                                  {/* 🔹 Meta Row (Like Count + Date) */}
                                  <div className={styles.metaInfo}>
                                    <div className={styles.metaItem}>
                                      <i className="bi bi-calendar3" />
                                      <span>
                                        {new Date(
                                          item.PublishedDate,
                                        ).toLocaleDateString("en-IN", {
                                          day: "2-digit",
                                          month: "short",
                                          year: "numeric",
                                        })}
                                      </span>
                                    </div>
                                  </div>

                                  <h3 ref={handleTitleRef(item.Title)}>
                                    {item.Title}
                                  </h3>
                                </div>
                              </div>
                            ),
                          )}
                        </div>

                        <button
                          className={styles.eventPlayPauseBtn}
                          onClick={this.toggleEvent}
                        >
                          {this.state.isEventPaused ? "▶" : "⏸"}
                        </button>
                      </div>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </Col>
            {/* <!-- ========== End MR Events Section ========== --> */}

            {/* <!-- ========== Start Lateral Moves Section ========== --> */}

            <Col className="mt-lg-0 mt-3 col-lg col-md-12 col-sm-6 col-12">
              <Card className={styles.rowFourthCard}>
                <Card.Header
                  className={`${styles.customCardHeader} d-flex justify-content-between align-items-center bg-white`}
                >
                  <h3 className={styles.weeklyNoticeHeader}>
                    {t.lateralMoves}
                  </h3>
                  <a
                    className={styles.weeklyNoticesViewmore}
                    style={{ cursor: "pointer" }}
                    onClick={() =>
                      this.setState({
                        showLateralMovesPage: true,
                      })
                    }
                  >
                    See All
                  </a>
                </Card.Header>
                <Card.Body>
                  <div className={styles.portalInfoCard}>
                    <div className={styles.portalListArea}>
                      {this.state.lateralMoves &&
                      this.state.lateralMoves.length > 0 ? (
                        this.state.lateralMoves.map((item) => (
                          <div
                            key={item.Id}
                            className={styles.portalListRow}
                            onClick={() => {
                              if (item.ImageUrl) {
                                window.open(item.ImageUrl, "_blank");
                              }
                            }}
                          >
                            <span>
                              <i className="bi bi-file-earmark-text" />
                              {item.Title}
                            </span>

                            <i className="bi bi-chevron-right" />
                          </div>
                        ))
                      ) : (
                        <div className={styles.noDataWrapper}>
                          <p className={styles.noDataText}>
                            No data to display
                          </p>
                        </div>
                      )}
                    </div>

                    {/* <button
                      className={styles.portalActionBtn}
                      onClick={() =>
                        this.setState({
                          showLateralMovesPage: true,
                        })
                      }
                    >
                      View All
                    </button> */}
                  </div>
                </Card.Body>
              </Card>
            </Col>

            {/* <!-- ========== End Lateral Moves Section ========== --> */}

            {/* <!-- ========== Start Success Stories Section ========== --> */}

            <Col className="mt-lg-0 mt-3 col-lg-3 col-md-12 col-sm-6 col-12">
              <Card className={styles.rowFourthCard}>
                <Card.Header
                  className={`${styles.customCardHeader} d-flex justify-content-between align-items-center bg-white`}
                >
                  <h3 className={styles.weeklyNoticeHeader}>
                    {t.successStories}
                  </h3>
                  {/* <a
                    className={styles.weeklyNoticesViewmore}
                    style={{ cursor: "pointer" }}
                  >
                    See All
                  </a> */}
                </Card.Header>
                <Card.Body className="p-0">
                  {this.state.successStories.length > 0 ? (
                    <Carousel
                      className={styles.customCarousel}
                      controls={false}
                      indicators
                      interval={3000}
                      pause={false}
                    >
                      {this.state.successStories.map((item) => (
                        <Carousel.Item key={item.Id}>
                          <div className={styles.carouselCard}>
                            <img
                              src={item.ImageUrl}
                              alt="Success Story"
                              className={styles.tabCarouselImg}
                            />

                            <div className={styles.carouselContent}>
                              <h4>Project Success 1</h4>
                              <p>Success story 1</p>
                            </div>
                          </div>
                        </Carousel.Item>
                      ))}
                    </Carousel>
                  ) : (
                    <div className={styles.noDataWrapperNewsAnnouncements}>
                      <p className={styles.noDataText}>No data to display</p>
                    </div>
                  )}
                </Card.Body>
              </Card>
            </Col>
            {/* <!-- ========== End Success Stories Section ========== --> */}
          </Row>
          {/* <!-- ========== End 4th row Section ========== --> */}

          {/* -----------------5th Row Start-------------- */}

          {/* -------------Vision, Mission and Testimonials----------------- */}

          <Row className="mt-3 g-3">
            <Col xs={12} sm={12} md={12} lg={9}>
              {/* <div className={styles.missionContentSection}> */}
              {this.state.vissionMission &&
              this.state.vissionMission.length > 0 ? (
                <Row>
                  {this.state.vissionMission.map((item) => (
                    <Col
                      md={6}
                      sm={6}
                      xs={12}
                      key={item.Id}
                      className="mt-md-0  mt-3"
                    >
                      <Card className={styles.rowFifthCard}>
                        <Card.Header
                          className={`${styles.customCardHeader} d-flex justify-content-between align-items-center `}
                        >
                          <h3 className={styles.weeklyNoticeHeader}>
                            {localStorage.getItem("MRLanguage") === "Hindi"
                              ? item.TitleHindi || item.VMTitle
                              : localStorage.getItem("MRLanguage") === "Marathi"
                                ? item.TitleMarathi || item.VMTitle
                                : item.VMTitle}
                          </h3>
                        </Card.Header>
                        <Card.Body className="ps-1 py-0 align-content-center">
                          <div className={styles.missionContent}>
                            {item.ImageUrl && (
                              <img
                                src={item.ImageUrl}
                                alt={item.VMTitle}
                                width={90}
                              />
                            )}

                            <p
                              className={styles.desc}
                              style={{ WebkitLineClamp: 5 }}
                              ref={(el) => {
                                if (el) {
                                  setTimeout(() => {
                                    const isOverflowing =
                                      el.scrollHeight > el.clientHeight;

                                    if (isOverflowing) {
                                      el.setAttribute("title", el.innerText);
                                    } else {
                                      el.removeAttribute("title");
                                    }
                                  }, 0);
                                }
                              }}
                            >
                              {item.VMDescription}
                            </p>
                          </div>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))}
                </Row>
              ) : (
                <div className={styles.noDataWrapper}>
                  <p className={styles.noDataText}>No data to display</p>
                </div>
              )}
              {/* </div> */}
            </Col>

            <Col xs={12} sm={12} md={12} lg={3}>
              <Card className={styles.rowFifthCard}>
                <Card.Header
                  className={`${styles.customCardHeader} d-flex justify-content-between align-items-center bg-white`}
                >
                  <h3 className={styles.weeklyNoticeHeader}>Testimonials</h3>
                </Card.Header>
                <Card.Body className="p-0">
                  {this.state.testimonials.length > 0 ? (
                    <Carousel
                      className={styles.customCarousel}
                      controls={false}
                      indicators
                      interval={3000}
                      pause={false}
                    >
                      {this.state.testimonials.map((item) => (
                        <Carousel.Item key={item.Id}>
                          <div className={styles.carouselCard}>
                            <img
                              src={item.ImageUrl}
                              alt="Testimonial"
                              className={styles.tabCarouselImg}
                            />

                            <div className={styles.carouselContent}>
                              <h4>Testimonial 1</h4>
                              <p>Testimonial 1 Testimonial 1</p>
                            </div>
                          </div>
                        </Carousel.Item>
                      ))}
                    </Carousel>
                  ) : (
                    <div className={styles.noDataWrapper}>
                      <p className={styles.noDataText}>No data to display</p>
                    </div>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* -------------Vision, Mission and Testimonials Ends----------------- */}

          {/* -----------------5th Row Ends-------------- */}

          {/* ================= new design section 1 ends ================= */}

          {/* ================= WELCOME BANNER    need to remove ================= */}
          {/* <div >
            {this.state.welcomeBanners &&
              this.state.welcomeBanners.length > 0 ? (
              <Carousel
                indicators
                controls
                interval={3000}
                pause={false}
              >
                {this.state.welcomeBanners.map((item) => (
                  <Carousel.Item key={item.Id}>
                    <a
                      href={item.RedirectURL?.Url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src={item.ImageUrl}
                        alt="Welcome Banner"
                        
                      />
                    </a>
                  </Carousel.Item>
                ))}
              </Carousel>
            ) : (
              <div className={styles.noDataWrapper}>
                <p className={styles.noDataText}>No data to display</p>
              </div>
            )}
          </div> */}

          {/* ---------------- Business Units ---------------- */}

          <Row>
            <Col md={12} className="px-2">
              <div className={styles.businessUnitsSection}>
                <h4 className={`${styles.sectionHeading}`}>
                  {t.businessUnits}
                </h4>

                {this.state.businessUnits &&
                this.state.businessUnits.length > 0 ? (
                  <div className={styles.marqueeWrapper}>
                    <div className={styles.marqueeTrack}>
                      {[
                        ...this.state.businessUnits,
                        ...this.state.businessUnits,
                      ].map((item, index) => (
                        <div
                          key={`${item.Id}_${index}`}
                          className={styles.marqueeItem}
                        >
                          <div
                            className={styles.unitCard}
                            style={{
                              cursor: item.RedirectURL?.Url
                                ? "pointer"
                                : "default",
                            }}
                            onClick={() => {
                              if (item.RedirectURL?.Url) {
                                window.open(item.RedirectURL.Url, "_blank");
                              }
                            }}
                          >
                            <img
                              src={
                                item.ImageUrl ? item.ImageUrl : NewsAnnouncement
                              }
                              alt={item.BUTitle}
                              className={styles.unitImage}
                              onError={(e) => {
                                (e.target as HTMLImageElement).src =
                                  NewsAnnouncement;
                              }}
                            />

                            <div className={styles.unitOverlay}>
                              <span className={styles.unitTitle}>
                                {item.BUTitle}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className={styles.noDataWrapper}>
                    <p className={styles.noDataText}>No data to display</p>
                  </div>
                )}
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    );
  }
}
