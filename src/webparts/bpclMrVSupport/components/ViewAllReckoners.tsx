
import * as React from "react";
import {
  Pagination,
  Form,
  Card,
  Row,
  Col,
} from "react-bootstrap";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";

import styles from "./ViewAllReckoners.module.scss";
import { IBpclMrVSupportProps } from "./IBpclMrVSupportProps";
import ViewAllReckonersService, {IReckonerItem,} from "../Services/VIewAllReckoners";

interface IReckonersProps extends IBpclMrVSupportProps {
  onBack?: () => void;
}

const ViewAllReckoners: React.FC<IReckonersProps> = (props) => {

  const service = React.useMemo(
    () => new ViewAllReckonersService(props.sp),
    [props.sp]
  );

  const [links, setLinks] = React.useState<IReckonerItem[]>([]);
  const [searchText, setSearchText] = React.useState("");
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(15);
  const [totalCount, setTotalCount] = React.useState(0);

  const totalPages = Math.ceil(totalCount / pageSize);

  const sortField = "DisplayOrder";
  const sortDirection: "asc" | "desc" = "asc";

  // LOAD RECKONERS
  const loadLinks = async (): Promise<void> => {
    try {
      const data = await service.getLinks(
        currentPage,
        pageSize,
        searchText,
        sortField,
        sortDirection,
        props.userId
      );

      const count = await service.getTotalCount(searchText);

      setLinks(data);
      setTotalCount(count);

    } catch (error) {
      console.error("Error loading reckoners:", error);
    }
  };

  React.useEffect(() => {
    void loadLinks();
  }, [currentPage, pageSize, searchText, service]);

  return (
    <section>
      <div className={styles.pageContainer}>

        {/* HEADER */}
        <div className={styles.banner}>

          <button
            type="button"
            className={styles.backIcon}
            onClick={() => props.onBack?.()}
            aria-label="Go back"
          >
            <i className="bi bi-chevron-left" />
          </button>

          <div className={styles.bannerIcon}>
            <i className="bi bi-journal-bookmark-fill" />
          </div>

          <div>
            <h3>View All Reckoners</h3>
            <p>Browse and access all your reckoners in one place.</p>
          </div>

        </div>

        {/* RECKONERS CARD */}
        <div className={styles.cardContainer}>

          <Card className={styles.listCard}>
            <Card.Body className="p-4">

              {/* SEARCH */}
              <Row className="gx-3 align-items-end mb-3">

                <Col xl={4} lg={5} md={7} sm={12}>

                  <Form.Label className={styles.formLabel}>
                    Search Reckoners
                  </Form.Label>

                  <div className={styles.reckonerSearchWrapper}>

                    {/* <i
                      className={`bi bi-search ${styles.reckonerSearchIcon}`}
                      aria-hidden="true"
                    /> */}

                    <Form.Control
                      type="search"
                      // className={styles.reckonerSearchInput}
                      placeholder="Search by reckoner title..."
                      aria-label="Search reckoners"
                      value={searchText}
                      onChange={(e) => {
                        setSearchText(e.target.value);
                        setCurrentPage(1);
                      }}
                    />

                  </div>

                </Col>

              </Row>

              {/* RECKONERS GRID */}
              <div className={styles.favouriteLinksGrid}>

                {links.length === 0 ? (

                  <div className={styles.emptyLinksMessage}>
                    No reckoners found.
                  </div>

                ) : (

                  links.map((item: IReckonerItem) => (

                    <a
                      key={item.Id}
                      href={item.RedirectURL || undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.myShortcutsListRow}
                      title={item.Title}
                    >

                      <span className={styles.shortcutItemContent}>

                        {/* DYNAMIC BOOTSTRAP ICON */}
                        <i
                          className={`${item.IconClass || "bi bi-link-45deg"} ${styles.shortcutIcon}`}
                          aria-hidden="true"
                        />

                        <span className={styles.shortcutTitle}>
                          {item.Title}
                        </span>

                      </span>

                      <i
                        className="bi bi-chevron-right"
                        aria-hidden="true"
                      />

                    </a>

                  ))

                )}

              </div>

              {/* PAGINATION */}
              <div className={styles.paginationSection}>

                <div className={styles.leftPagination}>

                  <span className={styles.pageInfo}>
                    Page {currentPage} of {Math.max(totalPages, 1)}
                  </span>

                  <Form.Select
                    className={styles.pageSize}
                    value={pageSize}
                    onChange={(e) => {
                      setPageSize(Number(e.target.value));
                      setCurrentPage(1);
                    }}
                    aria-label="Items per page"
                  >
                    <option value={15}>15 per page</option>
                    <option value={30}>30 per page</option>
                    <option value={45}>45 per page</option>
                  </Form.Select>

                </div>

                <Pagination className="mb-0 justify-content-end flex-wrap">

                  <Pagination.First
                    disabled={currentPage <= 1}
                    onClick={() => setCurrentPage(1)}
                  />

                  <Pagination.Prev
                    disabled={currentPage <= 1}
                    onClick={() => setCurrentPage((page) => page - 1)}
                  />

                  {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1
                  )
                    .filter(
                      (pageNo) =>
                        pageNo >= Math.max(1, currentPage - 2) &&
                        pageNo <= Math.min(totalPages, currentPage + 2)
                    )
                    .map((pageNo) => (

                      <Pagination.Item
                        key={pageNo}
                        active={pageNo === currentPage}
                        onClick={() => setCurrentPage(pageNo)}
                      >
                        {pageNo}
                      </Pagination.Item>

                    ))}

                  <Pagination.Next
                    disabled={
                      currentPage >= totalPages || totalPages === 0
                    }
                    onClick={() => setCurrentPage((page) => page + 1)}
                  />

                  <Pagination.Last
                    disabled={
                      currentPage >= totalPages || totalPages === 0
                    }
                    onClick={() => setCurrentPage(totalPages)}
                  />

                </Pagination>

              </div>

            </Card.Body>
          </Card>

        </div>
      </div>
    </section>
  );
};

export default ViewAllReckoners;
