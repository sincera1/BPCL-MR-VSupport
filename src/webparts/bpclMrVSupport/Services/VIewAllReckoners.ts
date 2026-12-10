
import { SPFI } from "@pnp/sp";
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";

export interface IReckonerItem {
    Id: number;
    Title: string;
    RedirectURL: string;
    IconClass: string;
    DisplayOrder: number;
    IsActive: boolean;
}

export default class ViewAllReckonersService {

    private sp: SPFI;

    constructor(sp: SPFI) {
        this.sp = sp;
    }

    // Get Reckoners with Search, Sorting and Pagination
    public async getLinks(
        currentPage: number,
        pageSize: number,
        searchText: string,
        sortField: string,
        sortDirection: "asc" | "desc",
        userId?: number
    ): Promise<IReckonerItem[]> {

        try {
            let filterQuery = "IsActive eq 1";

            if (searchText && searchText.trim() !== "") {
                const searchValue = searchText.trim().replace(/'/g, "''");
                filterQuery += ` and substringof('${searchValue}', Title)`;
            }

            const items = await this.sp.web.lists
                .getByTitle("MR_SL_Reckoners")
                .items
                .select(
                    "Id",
                    "Title",
                    "RedirectURL",
                    "IconClass",
                    "DisplayOrder",
                    "IsActive"
                )
                .filter(filterQuery)
                .orderBy(sortField, sortDirection === "asc")
                .skip((currentPage - 1) * pageSize)
                .top(pageSize)();

            return items.map((item: any) => ({
                Id: item.Id,
                Title: item.Title,
                RedirectURL: item.RedirectURL?.Url || item.RedirectURL || "",
                IconClass: item.IconClass || "",
                DisplayOrder: item.DisplayOrder || 0,
                IsActive: item.IsActive
            } as IReckonerItem));

        } catch (error) {
            console.error("Error fetching reckoners:", error);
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
                .getByTitle("MR_SL_Reckoners")
                .items
                .select("Id")
                .filter(filterQuery)
                .top(5000)();

            return items.length;

        } catch (error) {
            console.error("Error fetching reckoners count:", error);
            throw error;
        }
    }
}
