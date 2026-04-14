import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
  TextInput,
  ScrollView,
} from 'react-native';

export default function App() {
  const [screen, setScreen] = useState('dashboard');
  const [isPaused, setIsPaused] = useState(false);

  const [stocks, setStocks] = useState([
    { id: 1, symbol: 'AAPL', value: 120, change: 0 },
    { id: 2, symbol: 'TSLA', value: 95, change: 0 },
    { id: 3, symbol: 'MSFT', value: 140, change: 0 },
    { id: 4, symbol: 'AMZN', value: 110, change: 0 },
  ]);

  const [nameCount, setNameCount] = useState('5');
  const [generatedNames, setGeneratedNames] = useState([]);
  const [nameHistory, setNameHistory] = useState([]);

  const [pumps, setPumps] = useState([
    { id: 1, value: 20, direction: 1, total: 0, active: true },
    { id: 2, value: 60, direction: 1, total: 0, active: true },
    { id: 3, value: 85, direction: -1, total: 0, active: true },
    { id: 4, value: 40, direction: 1, total: 0, active: true },
  ]);

  const firstNames = [
    'Alex',
    'Jordan',
    'Taylor',
    'Morgan',
    'Chris',
    'Jamie',
    'Cameron',
    'Skyler',
  ];

  const lastNames = [
    'Smith',
    'Johnson',
    'Brown',
    'Lee',
    'Davis',
    'Miller',
    'Wilson',
    'Clark',
  ];

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setStocks((prevStocks) =>
        prevStocks.map((stock) => {
          const randomChange = Math.floor(Math.random() * 21) - 10;
          let newValue = stock.value + randomChange;

          if (newValue < 0) newValue = 0;
          if (newValue > 200) newValue = 200;

          return {
            ...stock,
            value: newValue,
            change: randomChange,
          };
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [isPaused]);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setPumps((prevPumps) =>
        prevPumps.map((pump) => {
          if (!pump.active) return pump;

          let newValue = pump.value + pump.direction * 5;
          let newDirection = pump.direction;

          if (newValue <= 0) {
            newValue = 0;
            newDirection = 1;
          }

          if (newValue >= 100) {
            newValue = 100;
            newDirection = -1;
          }

          return {
            ...pump,
            value: newValue,
            direction: newDirection,
            total: pump.total + newValue,
          };
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const generateNames = () => {
    const count = parseInt(nameCount, 10) || 0;
    const maxPossible = firstNames.length * lastNames.length;
    const names = [];
    const used = new Set();

    while (names.length < count && used.size < maxPossible) {
      const first =
        firstNames[Math.floor(Math.random() * firstNames.length)];
      const last =
        lastNames[Math.floor(Math.random() * lastNames.length)];
      const fullName = `${first} ${last}`;

      if (!used.has(fullName)) {
        used.add(fullName);
        names.push(fullName);
      }
    }

    setGeneratedNames(names);
    setNameHistory((prev) => [names, ...prev]);
  };

  const togglePump = (id) => {
    setPumps((prevPumps) =>
      prevPumps.map((pump) =>
        pump.id === id ? { ...pump, active: !pump.active } : pump
      )
    );
  };

  const handleReset = () => {
    setStocks([
      { id: 1, symbol: 'AAPL', value: 120, change: 0 },
      { id: 2, symbol: 'TSLA', value: 95, change: 0 },
      { id: 3, symbol: 'MSFT', value: 140, change: 0 },
      { id: 4, symbol: 'AMZN', value: 110, change: 0 },
    ]);

    setNameCount('5');
    setGeneratedNames([]);
    setNameHistory([]);

    setPumps([
      { id: 1, value: 20, direction: 1, total: 0, active: true },
      { id: 2, value: 60, direction: 1, total: 0, active: true },
      { id: 3, value: 85, direction: -1, total: 0, active: true },
      { id: 4, value: 40, direction: 1, total: 0, active: true },
    ]);

    setIsPaused(false);
    setScreen('dashboard');
  };

  const sortedStocks = [...stocks].sort((a, b) => b.value - a.value);
  const topStock = sortedStocks[0];

  const averageStockValue =
    stocks.reduce((sum, stock) => sum + stock.value, 0) / stocks.length;

  const totalPumpOutput = pumps.reduce((sum, pump) => sum + pump.total, 0);
  const activePumpCount = pumps.filter((pump) => pump.active).length;
  const highAlertPumpCount = pumps.filter((pump) => pump.value >= 90).length;

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.container}
    >
      <View style={styles.nav}>
        <Button title="Dashboard" onPress={() => setScreen('dashboard')} />
        <Button title="Stocks" onPress={() => setScreen('stocks')} />
        <Button title="Names" onPress={() => setScreen('names')} />
        <Button title="Oil" onPress={() => setScreen('oil')} />
      </View>

      <View style={styles.controlRow}>
        <View style={styles.controlButton}>
          <Button
            title={isPaused ? 'Resume' : 'Pause'}
            onPress={() => setIsPaused(!isPaused)}
          />
        </View>

        <View style={styles.controlButton}>
          <Button title="Reset" onPress={handleReset} />
        </View>
      </View>

      {screen === 'dashboard' && (
        <View style={styles.section}>
          <Text style={styles.title}>Dashboard</Text>

          <View style={styles.dashboardCard}>
            <Text style={styles.dashboardText}>
              System Status: {isPaused ? 'Paused' : 'Running'}
            </Text>
            <Text style={styles.dashboardText}>Total Stocks: {stocks.length}</Text>
            <Text style={styles.dashboardText}>
              Average Stock Value: {averageStockValue.toFixed(2)}
            </Text>
            <Text style={styles.dashboardText}>
              Highest Stock: {topStock.symbol} (${topStock.value})
            </Text>
            <Text style={styles.dashboardText}>
              Current Generated Names: {generatedNames.length}
            </Text>
            <Text style={styles.dashboardText}>
              Name History Count: {nameHistory.length}
            </Text>
            <Text style={styles.dashboardText}>Total Pumps: {pumps.length}</Text>
            <Text style={styles.dashboardText}>
              Active Pumps: {activePumpCount}
            </Text>
            <Text style={styles.dashboardText}>
              Pumps in Alert State: {highAlertPumpCount}
            </Text>
            <Text style={styles.dashboardText}>
              Total Pump Output: {totalPumpOutput}
            </Text>
          </View>
        </View>
      )}

      {screen === 'stocks' && (
        <View style={styles.section}>
          <Text style={styles.title}>Stock Ticker</Text>

          {sortedStocks.map((stock) => (
            <View
              key={stock.id}
              style={[
                styles.stockCard,
                topStock.id === stock.id && styles.topStockCard,
              ]}
            >
              <Text style={styles.stockText}>
                {stock.symbol} - ${stock.value}
              </Text>

              <Text
                style={[
                  styles.changeText,
                  stock.change >= 0 ? styles.positiveText : styles.negativeText,
                ]}
              >
                Change: {stock.change > 0 ? `+${stock.change}` : stock.change}
              </Text>

              {topStock.id === stock.id && (
                <Text style={styles.topLabel}>Top Performer</Text>
              )}

              <View style={styles.barBackground}>
                <View
                  style={[
                    styles.barFill,
                    { width: `${(stock.value / 200) * 100}%` },
                  ]}
                />
              </View>
            </View>
          ))}
        </View>
      )}

      {screen === 'names' && (
        <View style={styles.section}>
          <Text style={styles.title}>Name Generator</Text>

          <TextInput
            style={styles.input}
            value={nameCount}
            onChangeText={setNameCount}
            keyboardType="numeric"
            placeholder="Enter number of names"
            placeholderTextColor="#7f8c9a"
          />

          <Button title="Generate Names" onPress={generateNames} />

          <Text style={styles.subTitle}>Current Names</Text>
          {generatedNames.length === 0 ? (
            <Text style={styles.emptyText}>No names generated yet.</Text>
          ) : (
            generatedNames.map((name, index) => (
              <Text key={index} style={styles.listText}>
                {name}
              </Text>
            ))
          )}

          <Text style={styles.subTitle}>History</Text>
          {nameHistory.length === 0 ? (
            <Text style={styles.emptyText}>No history yet.</Text>
          ) : (
            nameHistory.map((group, index) => (
              <View key={index} style={styles.historyBox}>
                <Text style={styles.historyTitle}>Generation {index + 1}</Text>
                {group.map((name, i) => (
                  <Text key={i} style={styles.listText}>
                    {name}
                  </Text>
                ))}
              </View>
            ))
          )}
        </View>
      )}

      {screen === 'oil' && (
        <View style={styles.section}>
          <Text style={styles.title}>Oil Pump Monitor</Text>

          <View style={styles.pumpGrid}>
            {pumps.map((pump) => (
              <View key={pump.id} style={styles.pumpCard}>
                <Text style={styles.stockText}>Pump #{pump.id}</Text>
                <Text style={styles.cardText}>Current Value: {pump.value}</Text>
                <Text style={styles.cardText}>
                  Direction: {pump.direction === 1 ? 'Increasing' : 'Decreasing'}
                </Text>
                <Text style={styles.cardText}>Total Output: {pump.total}</Text>
                <Text style={styles.cardText}>
                  Status: {pump.active ? 'Active' : 'Off'}
                </Text>

                {pump.value >= 90 && (
                  <Text style={styles.alertText}>Alert: High Pressure</Text>
                )}

                <View style={styles.barBackground}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        width: `${pump.value}%`,
                        backgroundColor:
                          pump.direction === 1 ? '#00ff88' : '#ff4d4d',
                      },
                    ]}
                  />
                </View>

                <View style={styles.toggleButton}>
                  <Button
                    title={pump.active ? 'Turn Off' : 'Turn On'}
                    onPress={() => togglePump(pump.id)}
                  />
                </View>
              </View>
            ))}
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#0b0f14',
  },
  container: {
    flexGrow: 1,
    minHeight: '100%',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 40,
    backgroundColor: '#0b0f14',
  },
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  controlRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 10,
  },
  controlButton: {
    flex: 1,
    marginHorizontal: 5,
  },
  section: {
    marginTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#00e0ff',
  },
  subTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#00e0ff',
  },
  dashboardCard: {
    backgroundColor: '#121821',
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1f2a36',
  },
  dashboardText: {
    marginBottom: 6,
    fontSize: 16,
    color: '#d0d7de',
  },
  stockCard: {
    backgroundColor: '#121821',
    padding: 12,
    marginBottom: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1f2a36',
  },
  topStockCard: {
    borderColor: '#00ff88',
    borderWidth: 2,
  },
  stockText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  changeText: {
    marginTop: 4,
    marginBottom: 6,
    fontWeight: 'bold',
  },
  positiveText: {
    color: '#00ff88',
  },
  negativeText: {
    color: '#ff4d4d',
  },
  topLabel: {
    color: '#00ff88',
    fontWeight: 'bold',
    marginBottom: 6,
  },
  barBackground: {
    height: 12,
    backgroundColor: '#1f2a36',
    borderRadius: 6,
    overflow: 'hidden',
    marginTop: 6,
  },
  barFill: {
    height: 12,
    backgroundColor: '#00e0ff',
  },
  input: {
    backgroundColor: '#121821',
    borderWidth: 1,
    borderColor: '#1f2a36',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    color: '#ffffff',
  },
  listText: {
    marginBottom: 4,
    color: '#d0d7de',
  },
  emptyText: {
    color: '#aab6c2',
  },
  historyBox: {
    backgroundColor: '#121821',
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1f2a36',
    marginBottom: 10,
  },
  historyTitle: {
    fontWeight: 'bold',
    marginBottom: 6,
    color: '#00e0ff',
  },
  pumpGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  pumpCard: {
    backgroundColor: '#121821',
    padding: 12,
    marginBottom: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1f2a36',
    width: '48%',
  },
  cardText: {
    color: '#d0d7de',
    marginTop: 2,
  },
  alertText: {
    color: '#ff4d4d',
    fontWeight: 'bold',
    marginTop: 6,
  },
  toggleButton: {
    marginTop: 10,
  },
});