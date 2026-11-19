from pathlib import Path
from langchain_community.document_loaders import PyPDFDirectoryLoader

# Folder containing our PDF documents
DOCS_DIR = Path(__file__).parent / "documents"

# Load all PDFs
loader = PyPDFDirectoryLoader(str(DOCS_DIR))
documents = loader.load()

print(f"Total pages loaded: {len(documents)}")

# Display the first few pages
for i, doc in enumerate(documents[:3]):
    print("\n" + "=" * 60)
    print(f"PAGE {i + 1}")
    print("=" * 60)

    print("Metadata:")
    print(doc.metadata)

    print("\nContent:")
    print(doc.page_content[:1000])