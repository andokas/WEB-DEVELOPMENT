import Link from "next/link"

export default function Home() {
  return (
    <main style={styles.main}>
      <div style={styles.container}>
        <h1 style={styles.title}>🍳 My Recipe Book</h1>
        <p style={styles.description}>
          Organize and manage your favorite recipes in one place
        </p>
        <div style={styles.buttonContainer}>
          <Link href="/signin" style={styles.button}>
            Sign In
          </Link>
          <Link href="/signup" style={{...styles.button, ...styles.buttonSecondary}}>
            Sign Up
          </Link>
        </div>
      </div>
    </main>
  )
}

const styles: { [key: string]: React.CSSProperties } = {
  main: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    padding: "2rem",
  },
  container: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "3rem",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
    textAlign: "center",
    maxWidth: "500px",
  },
  title: {
    fontSize: "2.5rem",
    marginBottom: "1rem",
    color: "#333",
  },
  description: {
    fontSize: "1.1rem",
    color: "#666",
    marginBottom: "2rem",
  },
  buttonContainer: {
    display: "flex",
    gap: "1rem",
    justifyContent: "center",
  },
  button: {
    padding: "0.75rem 2rem",
    fontSize: "1rem",
    borderRadius: "8px",
    backgroundColor: "#667eea",
    color: "white",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    transition: "background-color 0.3s",
  },
  buttonSecondary: {
    backgroundColor: "#764ba2",
  },
}
