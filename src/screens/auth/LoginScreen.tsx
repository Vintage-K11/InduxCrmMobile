import React, { useState } from "react";
import { View, Text, StyleSheet, Linking, TouchableOpacity, Alert } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { loginUserAsync, clearError } from "../../store/authSlice";
import { AppDispatch, RootState } from "../../store/store";

const LoginScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch<AppDispatch>();

  const { status, error } = useSelector((state: RootState) => state.auth);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }
    dispatch(loginUserAsync({ email, password }));
  };

  const handleEmailChange = (text: string) => {
    if (error) dispatch(clearError());
    setEmail(text);
  };

  const handlePasswordChange = (text: string) => {
    if (error) dispatch(clearError());
    setPassword(text);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Back!</Text>
      <Text style={styles.subtitle}>InduxCRM</Text>

      {error && <Text style={styles.errorText}>{error}</Text>}

      <Input placeholder="Email" value={email} onChangeText={handleEmailChange} />
      <Input
        placeholder="Password"
        value={password}
        onChangeText={handlePasswordChange}
        secureTextEntry
      />

      {/* Forgot Password */}
      <TouchableOpacity>
        <Text style={styles.forgotPassword}>Forgot Password?</Text>
      </TouchableOpacity>

      <Button
        title="Login"
        onPress={handleLogin}
        loading={status === 'loading'}
        disabled={status === 'loading'}
      />

      {/* Create Account Redirect */}
      <TouchableOpacity onPress={() => Linking.openURL("https://induxcrm.induxtechnology.com/register")}>
        <Text style={styles.createAccount}>
          Don’t have an account? <Text style={styles.link}>Create</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
    backgroundColor: "#f9f9f9",
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#333",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 18,
    color: "#666",
    marginBottom: 30,
  },
  errorText: {
    color: 'red',
    marginBottom: 10,
    textAlign: 'center',
  },
  forgotPassword: {
    alignSelf: "flex-end",
    marginTop: 4,
    marginBottom: 15,
    color: "#6a11cb",
    fontSize: 14,
  },
  createAccount: {
    marginTop: 20,
    color: "#666",
    fontSize: 15,
  },
  link: {
    color: "#6a11cb",
    fontWeight: "bold",
  },
});

export default LoginScreen;
