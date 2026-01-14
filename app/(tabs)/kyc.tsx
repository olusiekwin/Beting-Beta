import { router, Stack } from 'expo-router';
import { ArrowLeft, Camera, CheckCircle, FileText, Upload, User as UserIcon } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';

type VerificationStatus = 'not_started' | 'pending' | 'verified' | 'rejected';
type DocumentType = 'id' | 'passport' | 'drivers_license';

interface KYCStep {
  id: string;
  title: string;
  description: string;
  status: VerificationStatus;
  icon: typeof UserIcon;
}

export default function KYCScreen() {
  const [selectedDocType, setSelectedDocType] = useState<DocumentType>('id');
  const [fullName, setFullName] = useState<string>('');
  const [idNumber, setIdNumber] = useState<string>('');
  const [dateOfBirth, setDateOfBirth] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [documentUploaded, setDocumentUploaded] = useState<boolean>(false);
  const [selfieUploaded, setSelfieUploaded] = useState<boolean>(false);

  const kycSteps: KYCStep[] = [
    {
      id: 'personal',
      title: 'Personal Information',
      description: 'Provide your personal details',
      status: 'verified',
      icon: UserIcon,
    },
    {
      id: 'document',
      title: 'Identity Document',
      description: 'Upload a valid ID document',
      status: documentUploaded ? 'verified' : 'not_started',
      icon: FileText,
    },
    {
      id: 'selfie',
      title: 'Selfie Verification',
      description: 'Take a selfie for verification',
      status: selfieUploaded ? 'verified' : 'not_started',
      icon: Camera,
    },
  ];

  const documentTypes = [
    { id: 'id' as DocumentType, label: 'National ID' },
    { id: 'passport' as DocumentType, label: 'Passport' },
    { id: 'drivers_license' as DocumentType, label: "Driver's License" },
  ];

  const handleUploadDocument = () => {
    Alert.alert(
      'Upload Document',
      'Choose upload method:',
      [
        {
          text: 'Take Photo',
          onPress: () => {
            console.log('Take photo');
            setDocumentUploaded(true);
          },
        },
        {
          text: 'Choose from Gallery',
          onPress: () => {
            console.log('Choose from gallery');
            setDocumentUploaded(true);
          },
        },
        { text: 'Cancel', style: 'cancel' },
      ],
    );
  };

  const handleTakeSelfie = () => {
    Alert.alert('Take Selfie', 'Camera will open for selfie verification', [
      {
        text: 'Open Camera',
        onPress: () => {
          console.log('Open camera');
          setSelfieUploaded(true);
        },
      },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleSubmit = () => {
    if (!fullName || !idNumber || !dateOfBirth || !address) {
      Alert.alert('Incomplete Information', 'Please fill in all personal details');
      return;
    }

    if (!documentUploaded) {
      Alert.alert('Document Required', 'Please upload your identity document');
      return;
    }

    if (!selfieUploaded) {
      Alert.alert('Selfie Required', 'Please take a selfie for verification');
      return;
    }

    Alert.alert(
      'KYC Submitted',
      'Your KYC documents have been submitted for review. You will be notified once verified.',
      [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ],
    );
  };

  const getStatusColor = (status: VerificationStatus) => {
    switch (status) {
      case 'verified':
        return Colors.success;
      case 'pending':
        return Colors.warning;
      case 'rejected':
        return Colors.error;
      default:
        return Colors.gray500;
    }
  };

  return (
    <View style={styles.background}>
      <Stack.Screen
        options={{
          headerShown: true,
          headerStyle: { backgroundColor: Colors.primary },
          headerTintColor: Colors.white,
          headerTitle: 'KYC Verification',
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
              <ArrowLeft color={Colors.white} size={24} />
            </TouchableOpacity>
          ),
        }}
      />
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.headerCard}>
            <Text style={styles.headerTitle}>Verify Your Identity</Text>
            <Text style={styles.headerDescription}>
              Complete KYC verification to unlock full account features and higher withdrawal limits
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Verification Steps</Text>
            <View style={styles.stepsList}>
              {kycSteps.map((step, index) => (
                <View key={step.id} style={styles.stepItem}>
                  <View
                    style={[
                      styles.stepIconContainer,
                      { backgroundColor: getStatusColor(step.status) + '22' },
                    ]}
                  >
                    {step.status === 'verified' ? (
                      <CheckCircle color={Colors.success} size={24} />
                    ) : (
                      <step.icon color={getStatusColor(step.status)} size={24} />
                    )}
                  </View>
                  <View style={styles.stepInfo}>
                    <Text style={styles.stepTitle}>{step.title}</Text>
                    <Text style={styles.stepDescription}>{step.description}</Text>
                  </View>
                  <View
                    style={[
                      styles.statusBadge,
                      { backgroundColor: getStatusColor(step.status) + '22' },
                    ]}
                  >
                    <Text style={[styles.statusText, { color: getStatusColor(step.status) }]}>
                      {step.status === 'not_started' ? 'Pending' : step.status}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Personal Information</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Full Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your full name"
                placeholderTextColor={Colors.gray500}
                value={fullName}
                onChangeText={setFullName}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>ID Number</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your ID number"
                placeholderTextColor={Colors.gray500}
                value={idNumber}
                onChangeText={setIdNumber}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Date of Birth</Text>
              <TextInput
                style={styles.input}
                placeholder="DD/MM/YYYY"
                placeholderTextColor={Colors.gray500}
                value={dateOfBirth}
                onChangeText={setDateOfBirth}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Address</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your address"
                placeholderTextColor={Colors.gray500}
                value={address}
                onChangeText={setAddress}
                multiline
                numberOfLines={3}
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Document Type</Text>
            <View style={styles.documentTypesList}>
              {documentTypes.map((type) => (
                <TouchableOpacity
                  key={type.id}
                  style={[
                    styles.documentTypeButton,
                    selectedDocType === type.id && styles.documentTypeButtonActive,
                  ]}
                  onPress={() => setSelectedDocType(type.id)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.documentTypeText,
                      selectedDocType === type.id && styles.documentTypeTextActive,
                    ]}
                  >
                    {type.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Upload Document</Text>
            <TouchableOpacity
              style={styles.uploadButton}
              onPress={handleUploadDocument}
              activeOpacity={0.7}
            >
              <View style={styles.uploadIconContainer}>
                {documentUploaded ? (
                  <CheckCircle color={Colors.success} size={32} />
                ) : (
                  <Upload color={Colors.accent} size={32} />
                )}
              </View>
              <Text style={styles.uploadText}>
                {documentUploaded ? 'Document Uploaded' : 'Upload Document'}
              </Text>
              <Text style={styles.uploadDescription}>
                {documentUploaded
                  ? 'Tap to change document'
                  : 'Take a photo or choose from gallery'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Selfie Verification</Text>
            <TouchableOpacity
              style={styles.uploadButton}
              onPress={handleTakeSelfie}
              activeOpacity={0.7}
            >
              <View style={styles.uploadIconContainer}>
                {selfieUploaded ? (
                  <CheckCircle color={Colors.success} size={32} />
                ) : (
                  <Camera color={Colors.accent} size={32} />
                )}
              </View>
              <Text style={styles.uploadText}>
                {selfieUploaded ? 'Selfie Captured' : 'Take Selfie'}
              </Text>
              <Text style={styles.uploadDescription}>
                {selfieUploaded ? 'Tap to retake selfie' : 'Take a clear photo of your face'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>Why KYC?</Text>
            <Text style={styles.infoText}>• Secure your account</Text>
            <Text style={styles.infoText}>• Increase withdrawal limits</Text>
            <Text style={styles.infoText}>• Comply with regulations</Text>
            <Text style={styles.infoText}>• Faster withdrawals</Text>
          </View>

          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleSubmit}
            activeOpacity={0.8}
          >
            <Text style={styles.submitButtonText}>Submit for Verification</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  safeArea: {
    flex: 1,
  },
  headerButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
  },
  headerCard: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 16,
    padding: 24,
    marginBottom: 32,
    borderLeftWidth: 4,
    borderLeftColor: Colors.accent,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: Colors.white,
    marginBottom: 8,
  },
  headerDescription: {
    fontSize: 14,
    color: Colors.gray300,
    lineHeight: 20,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.white,
    marginBottom: 16,
  },
  stepsList: {
    gap: 12,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    padding: 16,
  },
  stepIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  stepInfo: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.white,
    marginBottom: 4,
  },
  stepDescription: {
    fontSize: 13,
    color: Colors.gray400,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600' as const,
    textTransform: 'capitalize',
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.gray300,
    marginBottom: 8,
  },
  input: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: Colors.white,
    borderWidth: 2,
    borderColor: Colors.accent + '44',
  },
  documentTypesList: {
    flexDirection: 'row',
    gap: 12,
  },
  documentTypeButton: {
    flex: 1,
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  documentTypeButtonActive: {
    backgroundColor: Colors.accent + '22',
    borderColor: Colors.accent,
  },
  documentTypeText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.gray400,
  },
  documentTypeTextActive: {
    color: Colors.accent,
  },
  uploadButton: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.accent + '44',
    borderStyle: 'dashed',
  },
  uploadIconContainer: {
    marginBottom: 12,
  },
  uploadText: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.white,
    marginBottom: 4,
  },
  uploadDescription: {
    fontSize: 13,
    color: Colors.gray400,
  },
  infoBox: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderLeftWidth: 4,
    borderLeftColor: Colors.accent,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.white,
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: Colors.gray300,
    marginBottom: 6,
  },
  submitButton: {
    backgroundColor: Colors.accent,
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  submitButtonText: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.primary,
  },
});
