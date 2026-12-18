import { AppRouter } from "./router/AppRouter";
import { StoreProvider } from "./providers/store-provider/StoreProvider";

function App() {
  return (
    <StoreProvider>
      <AppRouter />
    </StoreProvider>
  );
}

export default App;
