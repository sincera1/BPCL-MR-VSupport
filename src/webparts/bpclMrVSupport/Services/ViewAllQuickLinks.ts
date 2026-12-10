
import { WebPartContext } from "@microsoft/sp-webpart-base";
import { SPFI } from "@pnp/sp";

import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";

export interface IQuickLinkItem {
    Id: number;
    Title: string;
    DisplayOrder: number;
    RedirectURL: string;
    ImageUrl: string;
}

export default class ViewAllQuickLinksService {

    private sp: SPFI;
    private siteUrl: string;

    constructor(sp: SPFI, context: WebPartContext) {
        this.sp = sp;
        this.siteUrl = context.pageContext.web.absoluteUrl;
    }

    // Get Quick Links with Search, Sorting and Pagination
    public async getLinks(
        currentPage: number,
        pageSize: number,
        searchText: string,
        sortField: string,
        sortDirection: "asc" | "desc"
    ): Promise<IQuickLinkItem[]> {

        try {

            let filterQuery = "IsActive eq 1";

            if (searchText && searchText.trim() !== "") {
                const searchValue = searchText.trim().replace(/'/g, "''");
                filterQuery += ` and substringof('${searchValue}', Title)`;
            }

            const items = await this.sp.web.lists
                .getByTitle("MR_SL_QuickLinks")
                .items
                .select(
                    "Id",
                    "Title",
                    "DisplayOrder",
                    "RedirectURL",
                    "CoverImage",
                    "IsActive"
                )
                .filter(filterQuery)
                .orderBy(sortField, sortDirection === "asc")
                .skip((currentPage - 1) * pageSize)
                .top(pageSize)();

            return items.map((item: any) => {

                let imageUrl = "";

                if (item.CoverImage) {

                    try {

                        const img = typeof item.CoverImage === "string"
                            ? JSON.parse(item.CoverImage)
                            : item.CoverImage;

                        if (img.serverRelativeUrl) {

                            imageUrl = img.serverRelativeUrl.startsWith("http")
                                ? img.serverRelativeUrl
                                : `${window.location.origin}${img.serverRelativeUrl}`;

                        } else if (img.fileName) {

                            imageUrl = `${this.siteUrl}/Lists/MR_SL_QuickLinks/Attachments/${item.Id}/${img.fileName}`;

                        }

                    } catch (error) {

                        console.error(
                            `Error processing CoverImage for Quick Link ${item.Id}:`,
                            error
                        );

                    }
                }

                return {
                    Id: item.Id,
                    Title: item.Title,
                    DisplayOrder: item.DisplayOrder || 0,
                    RedirectURL: item.RedirectURL?.Url || item.RedirectURL || "",
                    ImageUrl: imageUrl
                } as IQuickLinkItem;

            });

        } catch (error) {

            console.error("Error fetching Quick Links:", error);
            throw error;

        }
    }

    // Get Total Count for Pagination
    public async getTotalCount(searchText: string): Promise<number> {

        try {

            let filterQuery = "IsActive eq 1";

            if (searchText && searchText.trim() !== "") {
                const searchValue = searchText.trim().replace(/'/g, "''");
                filterQuery += ` and substringof('${searchValue}', Title)`;
            }

            const items = await this.sp.web.lists
                .getByTitle("MR_SL_QuickLinks")
                .items
                .select("Id")
                .filter(filterQuery)
                .top(5000)();

            return items.length;

        } catch (error) {

            console.error("Error fetching Quick Links count:", error);
            throw error;

        }
    }
}
