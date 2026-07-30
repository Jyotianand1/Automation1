export class loginclass{
    constructor(page)
    {
        this.page=page;
        this.username=page.locator('//input[@name="name"]')
        this.email=page.locator('//input[@data-qa="signup-email"]')
        this.button=page.getByRole('button',{name:'Signup'})
        this.password=page.locator('//input[@id="password"]')

        this.fname= page.locator('//input[@name="first_name"]')
        this.lname= page.locator('//input[@name="last_name"]')
        this.company= page.locator('//input[@name="company"]')
        this.address1= page.locator('//input[@id="address1"]')
        this.state= page.locator('//input[@id="state"]')
        this.city= page.locator('//input[@id="city"]')
        this.zipcode= page.locator('//input[@id="zipcode"]')
        this.mobile_number= page.locator('//input[@id="mobile_number"]')
        this.button1=page.getByRole('button',{name:'Create Account'}) 
    }
    async launchurl(url) {
        await this.page.goto(url)
    }
    async details(user_name,email) {
        await this.username.fill(user_name)
        await this.email.fill(email)
        await this.button.click()

    }
    async pwd(password) {
        await this.password.fill(password);
          
    }
     async addressinfo(user) {
        await this.fname.fill(user.fname);
        await this.lname.fill(user.lname);
        await this.company.fill(user.company);
        await this.address1.fill(user.address1);
        await this.state.fill(user.state);
        await this.city.fill(user.city);
        await this.zipcode.fill(user.zipcode);
        await this.mobile_number.fill(user.mobile_number);
        await this.button1.click()       
    }
     
}