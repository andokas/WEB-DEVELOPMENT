"use client"

import { useState, useEffect } from "react"
import { signOut } from "next-auth/react"
import { useRouter } from "next/navigation"

interface Recipe {
  id: string
  name: string
  ingredients: string
  instructions: string | null
  cookingTime: number | null
  servings: string | null
  imageUrl: string | null
  userId: string
  user?: {
    name: string | null
    email: string
  }
  createdAt: string
  updatedAt: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<"my" | "all">("my")
  const [formData, setFormData] = useState({
    name: "",
    ingredients: "",
    instructions: "",
    cookingTime: "",
    servings: "",
    imageUrl: "",
  })
  const [editingRecipe, setEditingRecipe] = useState<string | null>(null)
  const [error, setError] = useState("")

  useEffect(() => {
    fetchRecipes()
  }, [viewMode])

  const fetchRecipes = async () => {
    try {
      const url = viewMode === "all" ? "/api/recipes?all=true" : "/api/recipes"
      const response = await fetch(url)
      if (response.ok) {
        const data = await response.json()
        setRecipes(data.recipes)
      }
    } catch (err) {
      setError("Failed to fetch recipes")
    } finally {
      setLoading(false)
    }
  }

  const handleCreateRecipe = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    try {
      const payload = {
        name: formData.name,
        ingredients: formData.ingredients,
        instructions: formData.instructions,
        cookingTime: formData.cookingTime ? parseInt(formData.cookingTime) : null,
        servings: formData.servings || null,
        imageUrl: formData.imageUrl || null,
      }

      const response = await fetch("/api/recipes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })

      if (response.ok) {
        setFormData({ name: "", ingredients: "", instructions: "", cookingTime: "", servings: "", imageUrl: "" })
        fetchRecipes()
      } else {
        setError("Failed to create recipe")
      }
    } catch (err) {
      setError("An error occurred")
    }
  }

  const handleUpdateRecipe = async (id: string, updates: Partial<Recipe>) => {
    try {
      const response = await fetch(`/api/recipes/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updates),
      })

      if (response.ok) {
        fetchRecipes()
        setEditingRecipe(null)
      } else {
        setError("Failed to update recipe")
      }
    } catch (err) {
      setError("An error occurred")
    }
  }

  const handleDeleteRecipe = async (id: string) => {
    if (!confirm("Are you sure you want to delete this recipe?")) return

    try {
      const response = await fetch(`/api/recipes/${id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        fetchRecipes()
      } else {
        setError("Failed to delete recipe")
      }
    } catch (err) {
      setError("An error occurred")
    }
  }

  const handleSignOut = async () => {
    await signOut({ redirect: false })
    router.push("/")
  }

  if (loading) {
    return (
      <main style={styles.main}>
        <div style={styles.loading}>Loading...</div>
      </main>
    )
  }

  return (
    <main style={styles.main}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>🍳 My Recipe Book</h1>
          <div style={styles.headerActions}>
            <div style={styles.viewToggle}>
              <button
                onClick={() => setViewMode("my")}
                style={{
                  ...styles.toggleButton,
                  ...(viewMode === "my" ? styles.toggleButtonActive : {}),
                }}
              >
                My Recipes
              </button>
              <button
                onClick={() => setViewMode("all")}
                style={{
                  ...styles.toggleButton,
                  ...(viewMode === "all" ? styles.toggleButtonActive : {}),
                }}
              >
                All Recipes
              </button>
            </div>
            <button onClick={handleSignOut} style={styles.signOutButton}>
              Sign Out
            </button>
          </div>
        </div>

        {error && <div style={styles.error}>{error}</div>}

        {viewMode === "my" && (
          <div style={styles.formContainer}>
            <h2 style={styles.subtitle}>Add New Recipe</h2>
            <form onSubmit={handleCreateRecipe} style={styles.form}>
            <input
              type="text"
              placeholder="Recipe Name (e.g., Chocolate Chip Cookies)"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
              style={styles.input}
            />
            <textarea
              placeholder="Ingredients (e.g., 2 cups flour, 1 cup sugar, 2 eggs)"
              value={formData.ingredients}
              onChange={(e) =>
                setFormData({ ...formData, ingredients: e.target.value })
              }
              required
              style={styles.textarea}
              rows={3}
            />
            <textarea
              placeholder="Instructions"
              value={formData.instructions}
              onChange={(e) =>
                setFormData({ ...formData, instructions: e.target.value })
              }
              required
              style={styles.textarea}
              rows={4}
            />
            <div style={styles.row}>
              <input
                type="number"
                placeholder="Cooking Time (minutes)"
                value={formData.cookingTime}
                onChange={(e) =>
                  setFormData({ ...formData, cookingTime: e.target.value })
                }
                onBlur={(e) => {
                  const value = parseInt(e.target.value)
                  if (e.target.value && value < 1) {
                    alert("Cooking time must be at least 1 minute")
                    setFormData({ ...formData, cookingTime: "" })
                  }
                }}
                min="1"
                style={styles.inputSmall}
              />
              <input
                type="text"
                placeholder="Servings (e.g., 2, 4-6, or 8)"
                value={formData.servings}
                onChange={(e) =>
                  setFormData({ ...formData, servings: e.target.value })
                }
                style={styles.inputSmall}
              />
            </div>
            <div style={styles.imageUploadContainer}>
              <label style={styles.label}>Image (optional):</label>
              <div style={styles.row}>
                <input
                  type="url"
                  placeholder="Image URL"
                  value={formData.imageUrl}
                  onChange={(e) =>
                    setFormData({ ...formData, imageUrl: e.target.value })
                  }
                  style={styles.inputSmall}
                />
                <span style={styles.orText}>or</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files?.[0]
                    if (file) {
                      if (file.size > 5 * 1024 * 1024) {
                        alert("Image size must be less than 5MB")
                        e.target.value = ""
                        return
                      }
                      const reader = new FileReader()
                      reader.onloadend = () => {
                        setFormData({ ...formData, imageUrl: reader.result as string })
                      }
                      reader.readAsDataURL(file)
                    }
                  }}
                  style={styles.fileInput}
                />
              </div>
            </div>
            <button type="submit" style={styles.button}>
              Add Recipe
            </button>
          </form>
        </div>
        )}

        <div style={styles.itemsContainer}>
          <h2 style={styles.subtitle}>
            {viewMode === "my" ? "Your Recipes" : "All Recipes"} ({recipes.length})
          </h2>
          {recipes.length === 0 ? (
            <p style={styles.emptyText}>No recipes yet. Add your first recipe!</p>
          ) : (
            <div style={styles.itemsList}>
              {recipes.map((recipe) => (
                <div key={recipe.id} style={styles.itemCard}>
                  {editingRecipe === recipe.id ? (
                    <div style={styles.editForm}>
                      <input
                        type="text"
                        defaultValue={recipe.name}
                        onBlur={(e) =>
                          handleUpdateRecipe(recipe.id, { name: e.target.value })
                        }
                        style={styles.input}
                      />
                      <textarea
                        defaultValue={recipe.ingredients}
                        onBlur={(e) =>
                          handleUpdateRecipe(recipe.id, {
                            ingredients: e.target.value,
                          })
                        }
                        style={styles.textarea}
                        rows={3}
                      />
                      <textarea
                        defaultValue={recipe.instructions || ""}
                        onBlur={(e) =>
                          handleUpdateRecipe(recipe.id, {
                            instructions: e.target.value,
                          })
                        }
                        style={styles.textarea}
                        rows={3}
                      />
                      <button
                        onClick={() => setEditingRecipe(null)}
                        style={styles.cancelButton}
                      >
                        Done
                      </button>
                    </div>
                  ) : (
                    <>
                      <div style={styles.itemContent}>
                        <h3 style={styles.itemTitle}>{recipe.name}</h3>
                        {recipe.imageUrl && (
                          <img 
                            src={recipe.imageUrl} 
                            alt={recipe.name}
                            style={styles.recipeImage}
                          />
                        )}
                        <div style={styles.recipeInfo}>
                          {recipe.cookingTime && (
                            <span style={styles.badge}>⏱️ {recipe.cookingTime} min</span>
                          )}
                          {recipe.servings && (
                            <span style={styles.badge}>🍽️ {recipe.servings} servings</span>
                          )}
                        </div>
                        <div style={styles.section}>
                          <strong>Ingredients:</strong>
                          <ul style={styles.list}>
                            {recipe.ingredients.split('\n').filter(line => line.trim()).map((ingredient, idx) => (
                              <li key={idx}>{ingredient}</li>
                            ))}
                          </ul>
                        </div>
                        {recipe.instructions && (
                          <div style={styles.section}>
                            <strong>Instructions:</strong>
                            <ol style={styles.list}>
                              {recipe.instructions.split('\n').filter(line => line.trim()).map((instruction, idx) => (
                                <li key={idx}>{instruction}</li>
                              ))}
                            </ol>
                          </div>
                        )}
                        <p style={styles.itemDate}>
                          Added: {new Date(recipe.createdAt).toLocaleDateString()}
                          {recipe.user && viewMode === "all" && (
                            <> • By: {recipe.user.name || recipe.user.email}</>
                          )}
                        </p>
                      </div>
                      {viewMode === "my" && (
                        <div style={styles.itemActions}>
                          <button
                            onClick={() => setEditingRecipe(recipe.id)}
                            style={styles.editButton}
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteRecipe(recipe.id)}
                            style={styles.deleteButton}
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}

const styles: { [key: string]: React.CSSProperties } = {
  main: {
    minHeight: "100vh",
    padding: "2rem",
    background: "linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "2rem",
    backgroundColor: "white",
    padding: "1.5rem 2rem",
    borderRadius: "16px",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
  },
  title: {
    fontSize: "2.5rem",
    color: "#2c3e50",
    fontWeight: "700",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  subtitle: {
    fontSize: "1.75rem",
    color: "#2c3e50",
    marginBottom: "1.5rem",
    fontWeight: "600",
  },
  signOutButton: {
    padding: "0.75rem 1.75rem",
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "1rem",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 12px rgba(231, 76, 60, 0.3)",
  },
  headerActions: {
    display: "flex",
    gap: "1rem",
    alignItems: "center",
  },
  viewToggle: {
    display: "flex",
    gap: "0.5rem",
    backgroundColor: "#f0f0f0",
    padding: "0.25rem",
    borderRadius: "10px",
  },
  toggleButton: {
    padding: "0.5rem 1.25rem",
    backgroundColor: "transparent",
    color: "#666",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "0.95rem",
    transition: "all 0.3s ease",
  },
  toggleButtonActive: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    boxShadow: "0 2px 8px rgba(102, 126, 234, 0.3)",
  },
  formContainer: {
    backgroundColor: "white",
    padding: "2.5rem",
    borderRadius: "16px",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
    marginBottom: "2.5rem",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1.25rem",
  },
  input: {
    padding: "1rem",
    fontSize: "1rem",
    border: "2px solid #e8eaed",
    borderRadius: "10px",
    outline: "none",
    transition: "border-color 0.3s ease",
  },
  textarea: {
    padding: "1rem",
    fontSize: "1rem",
    border: "2px solid #e8eaed",
    borderRadius: "10px",
    outline: "none",
    fontFamily: "inherit",
    resize: "vertical",
    transition: "border-color 0.3s ease",
  },
  button: {
    padding: "1rem",
    fontSize: "1.1rem",
    fontWeight: "600",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 16px rgba(102, 126, 234, 0.4)",
  },
  itemsContainer: {
    backgroundColor: "white",
    padding: "2.5rem",
    borderRadius: "16px",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
  },
  itemsList: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
    gap: "1.5rem",
  },
  itemCard: {
    padding: "0",
    backgroundColor: "white",
    borderRadius: "12px",
    border: "1px solid #e8eaed",
    overflow: "hidden",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
  },
  itemContent: {
    padding: "1.5rem",
  },
  itemHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "0.5rem",
  },
  itemTitle: {
    fontSize: "1.5rem",
    color: "#2c3e50",
    fontWeight: "600",
    marginBottom: "0.5rem",
  },
  checkbox: {
    width: "20px",
    height: "20px",
    cursor: "pointer",
  },
  itemDescription: {
    color: "#555",
    marginBottom: "0.5rem",
    lineHeight: "1.6",
  },
  itemDate: {
    fontSize: "0.85rem",
    color: "#95a5a6",
    marginTop: "1rem",
  },
  itemActions: {
    display: "flex",
    gap: "0.75rem",
    padding: "1rem 1.5rem",
    backgroundColor: "#f8f9fa",
    borderTop: "1px solid #e8eaed",
  },
  editButton: {
    flex: 1,
    padding: "0.75rem 1rem",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "0.95rem",
    fontWeight: "600",
    transition: "all 0.3s ease",
  },
  deleteButton: {
    flex: 1,
    padding: "0.75rem 1rem",
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "0.95rem",
    fontWeight: "600",
    transition: "all 0.3s ease",
  },
  cancelButton: {
    padding: "0.75rem 1.5rem",
    backgroundColor: "#95a5a6",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
  },
  editForm: {
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
  },
  error: {
    padding: "1rem",
    backgroundColor: "#fee",
    color: "#c33",
    borderRadius: "8px",
    marginBottom: "1rem",
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    padding: "2rem",
  },
  loading: {
    textAlign: "center",
    color: "white",
    fontSize: "1.5rem",
  },
  row: {
    display: "flex",
    gap: "1rem",
  },
  inputSmall: {
    flex: 1,
    padding: "0.75rem",
    fontSize: "1rem",
    border: "2px solid #e0e0e0",
    borderRadius: "8px",
    outline: "none",
  },
  recipeInfo: {
    display: "flex",
    gap: "0.75rem",
    marginBottom: "1.25rem",
    flexWrap: "wrap",
  },
  badge: {
    padding: "0.5rem 1rem",
    background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    color: "white",
    borderRadius: "20px",
    fontSize: "0.9rem",
    fontWeight: "600",
    display: "inline-flex",
    alignItems: "center",
    gap: "0.25rem",
  },
  section: {
    marginBottom: "1.5rem",
  },
  list: {
    marginTop: "0.75rem",
    marginBottom: "0.75rem",
    paddingLeft: "1.5rem",
    color: "#2c3e50",
    lineHeight: "1.8",
  },
  recipeImage: {
    width: "100%",
    height: "250px",
    objectFit: "cover",
    borderRadius: "0",
    marginBottom: "0",
  },
  imageUploadContainer: {
    marginBottom: "1rem",
  },
  label: {
    display: "block",
    marginBottom: "0.5rem",
    color: "#2c3e50",
    fontSize: "0.95rem",
    fontWeight: "600",
  },
  orText: {
    padding: "0 0.75rem",
    color: "#95a5a6",
    display: "flex",
    alignItems: "center",
    fontWeight: "600",
  },
  fileInput: {
    flex: 1,
    padding: "0.75rem",
    fontSize: "0.95rem",
    border: "2px solid #e8eaed",
    borderRadius: "10px",
    outline: "none",
    backgroundColor: "white",
  },
}
