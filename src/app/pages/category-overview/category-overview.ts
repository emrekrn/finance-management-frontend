import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { TableModule } from 'primeng/table';
import { FormsModule } from '@angular/forms';
import { Select } from 'primeng/select';
import { Tag } from 'primeng/tag';
import { Button } from 'primeng/button';
import {
  CategoryDto,
  CategoryService,
  CreateCategoryReq,
  TransactionType,
  UpdateCategoryReq,
} from '../../../../generated_openapi';
import { catchError, EMPTY, tap } from 'rxjs';
import { MessageService } from 'primeng/api';
import { InputText } from 'primeng/inputtext';
import { SelectButton } from 'primeng/selectbutton';
import { ColorOptions, TransactionTypeOptions } from '../../shared/constants';
import { Toast } from 'primeng/toast';

@Component({
  selector: 'app-category-overview',
  imports: [TableModule, FormsModule, Tag, Button, InputText, SelectButton, Select, Toast],
  templateUrl: './category-overview.html',
  styleUrl: './category-overview.scss',
  providers: [MessageService],
})
export class CategoryOverview implements OnInit {
  public readonly categoryService: CategoryService = inject(CategoryService);
  public readonly messageService: MessageService = inject(MessageService);

  public readonly categories: WritableSignal<CategoryDto[]> = signal([]);
  public readonly editingRowKeys: WritableSignal<{ [s: number]: boolean }> = signal({});

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.categoryService.getCategories().subscribe(categories => {
      this.categories.set(categories);
    });
  }

  createCategory(category: CategoryDto) {
    const createCategoryReq: CreateCategoryReq = {
      name: category.name,
      type: category.type,
      color: category.color,
    };
    this.categoryService
      .createCategory({ createCategoryReq })
      .pipe(
        tap(() => this.loadCategories()),
        catchError(() => EMPTY),
      )
      .subscribe();
  }

  updateCategory(category: CategoryDto) {
    const updateCategoryReq: UpdateCategoryReq = {
      id: category.id,
      name: category.name,
      type: category.type,
      color: category.color,
    };

    this.categoryService
      .updateCategory({ updateCategoryReq })
      .pipe(
        tap(() => this.loadCategories()),
        catchError(() => EMPTY),
      )
      .subscribe();
  }

  deleteCategory(id: number) {
    this.categoryService
      .deleteCategory({ deleteResourceReq: { id } })
      .pipe(tap(() => this.removeCategoryById(id)))
      .subscribe();
  }

  removeCategoryById(categoryId: number) {
    this.categories.update(prev => prev.filter(category => category.id != categoryId));
  }

  onRowEditSave(category: CategoryDto) {
    const isCreate: boolean = !category.id;

    if (isCreate) {
      this.createCategory(category);
    } else {
      this.updateCategory(category);
    }

    this.messageService.add({
      severity: 'success',
      summary: 'Success',
      detail: 'Product is updated',
    });
  }

  onRowEditCancel(category: CategoryDto, index: number) {
    if (!category.id) {
      this.categories.update(prev => prev.filter(c => c.id != category.id));
    }
  }

  getSeverity(type: TransactionType) {
    switch (type) {
      case TransactionType.INCOME:
        return 'success';
      case TransactionType.OUTCOME:
        return 'warn';
      case TransactionType.INCOME_OUTCOME:
        return 'info';
    }
  }

  addCategory() {
    const newCategory: CategoryDto = {
      id: null,
      name: '',
      type: TransactionType.INCOME,
      color: '#FF6B6B',
    };
    this.categories.update(prev => [newCategory, ...prev]);
    this.editingRowKeys.set({ [newCategory.id]: true });
  }

  get isInCreationMode() {
    return this.categories()
      .flatMap(c => c.id)
      .includes(null);
  }

  protected readonly TransactionTypeOptions = TransactionTypeOptions;
  protected readonly ColorOptions = ColorOptions;
}
