import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Country, State, User } from '../../models/user.model';
import { UserService } from '../../services/user';
import { CommonModule } from '@angular/common';
import { faker } from '@faker-js/faker';
import { NgxPaginationModule } from 'ngx-pagination';


@Component({
  selector: 'app-register',
  imports: [FormsModule, ReactiveFormsModule, CommonModule, NgxPaginationModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class RegisterComponent implements OnInit {

  // ── Properties ──────────────────────────────────────────────────────────────
  @ViewChild('fileInput') fileInput!: ElementRef;

  form!: FormGroup;
  countries: Country[] = [];
  states: State[] = [];
  allStates: State[] = [];
  selectedFile!: File;
  isEditing = false;
  editingUserId: number | null = null;
  users: User[] = [];
  p: number = 1;
  selectedUserId: number | null = null;
  updatedUserId: number | null = null;
  updatedUserIds: number[] = [];
  searchText: string = '';
  pageSize: number = 5; // Default page size
  pageSizes: number[] = [5, 10, 50, 100];
  goToPage: number = 1;

  hobbiesList = ['Reading', 'Sports', 'Music', 'Travel'];

  // ── Constructor ──────────────────────────────────────────────────────────────
  constructor(private fb: FormBuilder, private userService: UserService) { }

  // ── Lifecycle ────────────────────────────────────────────────────────────────
  ngOnInit(): void {
    this.form = this.fb.group({
      name: [''],
      gender: [''],
      countryId: [''],
      stateId: [''],
      hobbies: [[]]
    });

    this.loadCountries();
    this.loadUsers();
  }

  get filteredUsers() {
    if (!this.searchText) {
      return this.users;
    }
    const search = this.searchText.toLowerCase();
    return this.users.filter(user =>
      user.name.toLowerCase().includes(search) ||
      user.gender.toLowerCase().includes(search) ||
      user.countryName?.toLowerCase().includes(search) ||
      user.stateName?.toLowerCase().includes(search)
    );
  }

  get totalPages() {
    return Math.ceil(this.filteredUsers.length / this.pageSize);
  }

  firstPage() {
    this.p = 1;
  }

  lastPage() {
    this.p = this.totalPages;
  }

  nextPage() {
    if (this.p < this.totalPages) {
      this.p++;
    }
  }

  prevPage() {
    if (this.p > 1) {
      this.p--;
    }
  }

  goToPageNumber() {
    if (this.goToPage >= 1 && this.goToPage <= this.totalPages) {
      this.p = this.goToPage;
    }
  }

  // ── Data Loading ─────────────────────────────────────────────────────────────
  loadCountries() {
    this.userService.getCountries().subscribe(res => {
      this.countries = res;
      this.loadAllStates();
    });
  }

  loadAllStates() {
    this.allStates = [];
    this.countries.forEach(country => {
      if (!country.id) return;
      this.userService.getStates(country.id).subscribe(states => {
        this.allStates.push(...states);
      });
    });
  }

  loadUsers() {
    this.userService.getUsers().subscribe(res => {
      this.users = res.map((user: any) => ({
        ...user,
        hobbies: typeof user.hobbies === 'string'
          ? user.hobbies.split(',').map((h: string) => h.trim())
          : user.hobbies
      }));
    });
  }

  // ── Event Handlers ───────────────────────────────────────────────────────────
  onCountryChange(event: any) {
    const id = Number(event.target.value); // ← parse to number
    console.log('Selected countryId:', id); // ← verify it's clean

    if (!id) return;

    this.form.patchValue({ stateId: '' });
    this.states = [];
    this.userService.getStates(id).subscribe(res => this.states = res);
  }

  onFileChange(event: any) {
    this.selectedFile = event.target.files[0];
  }

  onHobbyChange(event: any) {
    const hobbies = [...(this.form.value.hobbies || [])];

    if (event.target.checked) {
      hobbies.push(event.target.value);
    } else {
      const index = hobbies.indexOf(event.target.value);
      if (index > -1) hobbies.splice(index, 1);
    }

    this.form.patchValue({ hobbies });
  }

  // ── Submit ───────────────────────────────────────────────────────────────────
  submit() {
    if (this.form.invalid) {
      alert('Form Invalid. Please fill all required fields properly.');
      return;
    }

    const value = this.form.value;

    if (!value.name || value.name.trim() === '') {
      alert('Name is required');
      return;
    }

    if (!value.gender || value.gender.trim() === '') {
      alert('Gender is required');
      return;
    }

    if (!value.hobbies || value.hobbies.length === 0) {
      alert('Please select at least one hobby.');
      return;
    }

    if (!value.countryId || value.countryId === '') {
      alert('Please select a Country');
      return;
    }

    if (!value.stateId || value.stateId === '') {
      alert('Please select a State');
      return;
    }

    const formData = new FormData();
    formData.append('Name', value.name);
    formData.append('Gender', value.gender);
    formData.append('CountryId', value.countryId);
    formData.append('StateId', value.stateId);
    formData.append('Hobbies', value.hobbies.join(','));

    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    if (this.isEditing && this.editingUserId) {
      this.userService.updateUser(this.editingUserId, formData).subscribe({
        next: () => {
          alert('User Updated Successfully');
          if (!this.updatedUserIds.includes(this.editingUserId!)) {
            this.updatedUserIds.push(this.editingUserId!);
          }
          // this.updatedUserId = this.editingUserId;
          this.selectedUserId = null; 
          this.resetForm();
          this.loadUsers();
        },
        error: err => {
          console.log('Update error:', err); // ← add this to see the full error
          const message = err?.error?.title || err?.error?.message || err?.message || 'Something went wrong.';
          alert('Failed to Update User: ' + message);
        }
      });
    } else {
      this.userService.createUser(formData).subscribe({
        next: () => {
          alert('User Created Successfully');
          this.updatedUserId = null; 
          this.resetForm();
          this.loadUsers();
        },
        error: err => {
          console.log(err);
          const message = err?.error?.message || err?.message || 'Something went wrong';
          alert('Failed to Save User: ' + message);
        }
      });
    }
  }

  // ── Edit / Cancel ────────────────────────────────────────────────────────────
  editUser(user: User) {
    this.selectedUserId = user.id; // Yellow highlight
    this.updatedUserId = null;     
    this.isEditing = true;
    this.editingUserId = user.id;

    const countryId = Number(user.countryId); 
    const stateId = Number(user.stateId);     


    this.form.patchValue({
      name: user.name,
      gender: user.gender,
      countryId: countryId,
      hobbies: user.hobbies
    });

    this.userService.getStates(countryId).subscribe(res => {
      this.states = res;
      this.form.patchValue({ stateId: stateId });
    });
  }

  deleteUser(id: number) {

    if (!confirm('Are you sure you want to delete this user?')) {
      return;
    }

    this.userService.deleteUser(id).subscribe({
      next: () => {
        alert('User Deleted Successfully');
        this.loadUsers();
      },
      error: err => {
        console.log(err);
        alert('Failed to delete user');
      }
    });
  }

  cancelEdit() {
    this.isEditing = false;
    this.editingUserId = null;
    this.resetForm();
  }

  // ── Helpers ──────────────────────────────────────────────────────────────────
  getCountryName(countryId: number): string {
    return this.countries.find(c => c.id === countryId)?.name ?? '';
  }

  getStateName(stateId: number): string {
    return this.allStates.find(s => s.id === stateId)?.name ?? '';
  }

  // ── Reset ────────────────────────────────────────────────────────────────────
  resetForm() {
    this.form.reset({
      name: '',
      gender: '',
      countryId: '',
      stateId: '',
      hobbies: []
    });

    this.states = [];
    this.selectedFile = undefined as any;
    this.isEditing = false;
    this.editingUserId = null;

    if (this.fileInput) {
      this.fileInput.nativeElement.value = '';
    }
  }

  generateUsers(count: number = 100) {

    for (let i = 0; i < count; i++) {

      const formData = new FormData();

      const gender = faker.person.sex() === 'male' ? 'Male' : 'Female';

      const hobbiesList = ['Reading', 'Sports', 'Music', 'Travel'];
      const hobbies = faker.helpers.arrayElements(hobbiesList, 2);

      formData.append('Name', faker.person.fullName());
      formData.append('Gender', gender);
      formData.append('CountryId', faker.number.int({ min: 1, max: 2 }).toString());
      formData.append('StateId', faker.number.int({ min: 1, max: 5 }).toString());
      formData.append('Hobbies', hobbies.join(','));

      this.userService.createUser(formData).subscribe({
        next: () => {
          if (i === count - 1) {
            this.loadUsers();
          }
        },
        error: err => console.log(err)
      });

    }

  }

}


