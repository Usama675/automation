import { Page } from "@playwright/test";

export class CheckOutPage{
    constructor (private page : Page){}
    
    async fillCheckoutInformation(firstname : string, lastname : string, zipcode : string ){
        await this.page.fill('#first-name', firstname);
        await this.page.fill('#last-name', lastname);
        await this.page.fill('#postal-code', zipcode);
        await this.page.click('#continue');
        }
    
}