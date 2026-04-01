export class User {
  constructor(data) {
    this.id = data.id
    this.firstName = data.firstName
    this.lastName = data.lastName
    this.profession = data.profession
    this.city = data.city
    this.age = data.age
    this.email = data.email
    this.phone = data.phone
    this.salary = data.salary
    this.isActive = data.isActive
    this.avatar = data.avatar
    this.bio = data.bio
  }

  get fullName() {
    return `${this.firstName} ${this.lastName}`
  }

  get status() {
    return this.isActive ? 'Active' : 'Inactive'
  }

  get yearlySalary() {
    return this.salary * 12
  }

  get shortBio() {
    return `${this.bio.slice(0, 72)}...`
  }
}
