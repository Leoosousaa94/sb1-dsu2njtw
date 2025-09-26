#!/bin/bash

# DigitalMarket Platform Setup Script
echo "🚀 Setting up DigitalMarket Platform..."

# Check Node.js version
node_version=$(node -v | cut -d 'v' -f 2 | cut -d '.' -f 1)
if [ "$node_version" -lt 18 ]; then
    echo "❌ Node.js 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js version check passed"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Setup environment variables
if [ ! -f .env ]; then
    echo "⚙️ Creating environment file..."
    cp .env.example .env
    echo "📝 Please update .env with your actual configuration values"
fi

# Setup Git hooks (if Git is available)
if command -v git &> /dev/null; then
    echo "🔧 Setting up Git hooks..."
    npx husky install
fi

# Run initial build to check everything works
echo "🏗️ Running initial build..."
npm run build

echo "✅ Setup complete!"
echo ""
echo "📖 Next Steps:"
echo "1. Update .env with your configuration"
echo "2. Set up Supabase project and update credentials"
echo "3. Configure Stripe payment processing"
echo "4. Run 'npm run dev' to start development server"
echo ""
echo "📚 Documentation: ./docs/"
echo "🐛 Issues: Create an issue on GitHub"
echo "💬 Support: Join our Discord community"