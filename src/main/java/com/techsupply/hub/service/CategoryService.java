package com.techsupply.hub.service;

import com.techsupply.hub.dto.CategoryRequest;
import com.techsupply.hub.dto.CategoryResponse;

import java.util.List;

public interface CategoryService {
    
    CategoryResponse createCategory(CategoryRequest request);
    
    CategoryResponse updateCategory(Long id, CategoryRequest request);
    
    void deleteCategory(Long id);
    
    List<CategoryResponse> getAllCategories();
    
    CategoryResponse getCategoryById(Long id);
}
