import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Phone, MapPin, User } from "lucide-react";
import { useState } from "react";

// Dummy doctor data - TODO: Replace with Google Sheets integration
const dummyDoctors = [
  {
    name: "Dr. Sarah Johnson",
    specialty: "Ophthalmologist",
    phone: "(555) 123-4567",
    region: "Downtown Medical Center"
  },
  {
    name: "Dr. Michael Chen",
    specialty: "Retina Specialist",
    phone: "(555) 234-5678",
    region: "North Side Clinic"
  },
  {
    name: "Dr. Emily Rodriguez",
    specialty: "Pediatric Ophthalmologist",
    phone: "(555) 345-6789",
    region: "Children's Eye Care"
  },
  {
    name: "Dr. James Wilson",
    specialty: "Glaucoma Specialist",
    phone: "(555) 456-7890",
    region: "West End Eye Institute"
  },
  {
    name: "Dr. Lisa Thompson",
    specialty: "Cornea Specialist",
    phone: "(555) 567-8901",
    region: "Central Eye Hospital"
  }
];

const FindDoctorSection = () => {
  const [searchTerm, setSearchTerm] = useState("");
  
  // TODO: Replace with actual search functionality connected to Google Sheets
  const filteredDoctors = dummyDoctors.filter(doctor =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.region.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="find-doctor" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-medical-blue to-medical-teal bg-clip-text text-transparent">
              Find a Doctor
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto">
              Connect with qualified eye care professionals in your area. Search by name, 
              specialty, or location to find the right doctor for your needs.
            </p>
          </div>

          {/* Search Section */}
          <Card className="mb-8 shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5 text-medical-blue" />
                Search Doctors
              </CardTitle>
              <CardDescription>
                Enter your region, doctor name, or specialty to find available practitioners
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <div className="flex-1">
                  <Input
                    type="text"
                    placeholder="Search by name, specialty, or region..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full"
                  />
                </div>
                <Button variant="medical">
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Doctors Table */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Available Doctors</CardTitle>
              <CardDescription>
                {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''} found
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold text-foreground">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4" />
                          Name
                        </div>
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Specialty</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          Phone
                        </div>
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          Location
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDoctors.map((doctor, index) => (
                      <tr 
                        key={index} 
                        className="border-b border-border/50 hover:bg-muted/30 transition-colors duration-200"
                      >
                        <td className="py-4 px-4 font-medium text-medical-blue">{doctor.name}</td>
                        <td className="py-4 px-4 text-muted-foreground">{doctor.specialty}</td>
                        <td className="py-4 px-4">
                          <a 
                            href={`tel:${doctor.phone}`}
                            className="text-medical-blue hover:text-medical-teal transition-colors duration-200"
                          >
                            {doctor.phone}
                          </a>
                        </td>
                        <td className="py-4 px-4 text-muted-foreground">{doctor.region}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredDoctors.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No doctors found matching your search criteria.</p>
                </div>
              )}

              {/* Integration Note */}
              <div className="mt-6 p-4 bg-medical-light/20 border border-medical-blue/20 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>Note:</strong> This directory will be connected to a live database for real-time doctor availability and contact information.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default FindDoctorSection;