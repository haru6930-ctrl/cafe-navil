// ... (前略: CAFE_DATAやFEATURESの定義はそのまま)

        // メインアプリケーション
        const App = () => {
            const [activeTab, setActiveTab] = React.useState('home');
            const [searchQuery, setSearchQuery] = React.useState('');
            const [selectedRegion, setSelectedRegion] = React.useState('すべて');
            const [favorites, setFavorites] = React.useState([]);
            const [activeFeature, setActiveFeature] = React.useState(null);

            // 【新機能】お気に入りデータをファイルとして保存（スマホ対応）
            const downloadFavorites = () => {
                const blob = new Blob([JSON.stringify(favorites)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'my-cafe-favorites.json';
                a.click();
            };

            // フィルタリングロジック（タグと機能の紐付けを強化）
            const filteredCafes = CAFE_DATA.filter(cafe => {
                const matchRegion = selectedRegion === 'すべて' || cafe.region === selectedRegion;
                const matchSearch = cafe.name.includes(searchQuery) || cafe.address.includes(searchQuery) || cafe.description.includes(searchQuery);
                
                // タグベースのフィルタリング
                let matchFeature = true;
                if (activeFeature) {
                    const featureName = FEATURES.find(f => f.id === activeFeature)?.name;
                    matchFeature = cafe.tags.includes(featureName);
                }

                const matchFavorites = activeTab === 'favorites' ? favorites.includes(cafe.id) : true;
                
                return matchRegion && matchSearch && matchFeature && matchFavorites;
            });

            return (
                <div className="min-h-screen flex flex-col pb-20 md:pb-0">
                    {/* ヘッダー内にお気に入り書き出しボタンを追加 */}
                    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-cafe-100">
                        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
                            <h1 className="text-xl font-bold text-cafe-900 cursor-pointer" onClick={() => {setActiveTab('home'); setActiveFeature(null);}}>
                                全国カフェナビ
                            </h1>
                            {favorites.length > 0 && (
                                <button onClick={downloadFavorites} className="text-xs bg-cafe-100 px-3 py-1 rounded-full text-cafe-800">
                                    <i className="fa-solid fa-download mr-1"></i>保存
                                </button>
                            )}
                        </div>
                    </header>
                    
                    {/* ... (以下、リスト表示部分はそのまま) */}